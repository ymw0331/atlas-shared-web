import React, { useState, useEffect, useCallback } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerFooter,
  Button,
  Textarea,
  Spinner,
  Card,
  CardBody,
  CardHeader,
} from "@heroui/react";
import { XMarkIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import AlertModal from "../alert-modal";
import { getWithAuth, putWithAuth } from "../../utils";
import { AtlasConfig } from "../../types";

interface ConfigEditDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entityType?: string;
  fieldName?: string;
  onSaved?: () => void;
  apiEndpoint: string;
}

interface OptionRow {
  key: string;
  value: string;
}

export default function ConfigEditDrawer({
  isOpen,
  onClose,
  entityType,
  fieldName,
  onSaved,
  apiEndpoint,
}: ConfigEditDrawerProps) {
  const [config, setConfig] = useState<AtlasConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [options, setOptions] = useState<OptionRow[]>([]);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const fetchConfig = useCallback(async () => {
    if (!entityType || !fieldName) return;
    setIsLoading(true);
    try {
      const response = await getWithAuth(`${apiEndpoint}/${entityType}/${fieldName}`);
      if (response.ok) {
        const data = await response.json();
        setConfig(data);
        // Convert options object to array of rows
        const optionRows = Object.entries(data.options || {}).map(([key, value]) => ({
          key,
          value: value as string,
        }));
        setOptions(optionRows.length > 0 ? optionRows : [{ key: "", value: "" }]);
      }
    } catch (error) {
      console.error("Failed to fetch config:", error);
    } finally {
      setIsLoading(false);
    }
  }, [entityType, fieldName, apiEndpoint]);

  useEffect(() => {
    if (isOpen && entityType && fieldName) {
      fetchConfig();
    }
  }, [isOpen, entityType, fieldName, fetchConfig]);

  const handleOptionChange = (index: number, field: "key" | "value", newValue: string) => {
    const newOptions = [...options];
    newOptions[index][field] = newValue;
    setOptions(newOptions);
  };

  const handleAddRow = () => {
    setOptions([...options, { key: "", value: "" }]);
  };

  const handleDeleteRow = (index: number) => {
    if (options.length === 1) {
      setOptions([{ key: "", value: "" }]);
      return;
    }
    const newOptions = options.filter((_, i) => i !== index);
    setOptions(newOptions);
  };

  const handleSave = async () => {
    if (!entityType || !fieldName) return;

    // Convert options array back to object
    const optionsObject: Record<string, string> = {};
    options.forEach((row) => {
      if (row.key.trim()) {
        optionsObject[row.key.trim()] = row.value.trim();
      }
    });

    setIsSaving(true);
    try {
      const response = await putWithAuth(`${apiEndpoint}/${entityType}/${fieldName}`, {
        entity_type: entityType,
        field_name: fieldName,
        options: optionsObject,
      });

      if (response.ok) {
        onSaved?.();
        onClose();
      } else {
        const error = await response.json();
        setAlertMessage(error.detail || "Failed to update config");
      }
    } catch (error) {
      console.error("Failed to update config:", error);
      setAlertMessage("Failed to update config");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      placement="right"
      className="max-w-6xl"
      hideCloseButton
    >
      <DrawerContent>
        {isLoading ? (
          <div className="flex justify-center items-center h-full">
            <Spinner size="lg" />
          </div>
        ) : config ? (
          <>
            <DrawerHeader className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700">
              <div>
                <h1 className="text-xl font-semibold">Edit Config</h1>
                <p className="text-sm text-gray-500">{config.entity_type} / {config.field_name}</p>
              </div>
              <Button
                isIconOnly
                variant="light"
                onPress={onClose}
              >
                <XMarkIcon className="w-5 h-5" />
              </Button>
            </DrawerHeader>
            <DrawerBody className="p-4 !block">
              {/* Config Details */}
              <Card className="mb-4">
                <CardHeader className="bg-gray-100 dark:bg-gray-800 px-4 py-3">
                  <h2 className="text-base font-medium">Config Details</h2>
                </CardHeader>
                <CardBody className="px-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Entity Type</p>
                      <p className="font-medium">{config.entity_type || "-"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Field Name</p>
                      <p className="font-medium">{config.field_name || "-"}</p>
                    </div>
                  </div>
                </CardBody>
              </Card>

              {/* Options Editor */}
              <Card className="mb-4">
                <CardHeader className="bg-gray-100 dark:bg-gray-800 px-4 py-3">
                  <h2 className="text-base font-medium">Options</h2>
                </CardHeader>
                <CardBody className="px-4 py-4">
                  <div className="grid grid-cols-[1fr_1fr_auto] gap-3 text-sm font-medium text-gray-500 mb-3">
                    <span>Key</span>
                    <span>Value</span>
                    <span className="w-10"></span>
                  </div>
                  <div className="divide-y divide-gray-200 dark:divide-gray-700">
                    {options.map((option, index) => (
                      <div key={index} className="grid grid-cols-[1fr_1fr_auto] gap-3 items-start py-3 first:pt-0">
                        <Textarea
                          size="sm"
                          minRows={1}
                          placeholder="e.g. key"
                          value={option.key}
                          onChange={(e) => handleOptionChange(index, "key", e.target.value)}
                        />
                        <Textarea
                          size="sm"
                          minRows={1}
                          placeholder="e.g. value"
                          value={option.value}
                          onChange={(e) => handleOptionChange(index, "value", e.target.value)}
                        />
                        <Button
                          isIconOnly
                          size="sm"
                          variant="flat"
                          color="danger"
                          onPress={() => handleDeleteRow(index)}
                        >
                          <TrashIcon className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                  <Button
                    size="sm"
                    color="primary"
                    variant="flat"
                    startContent={<PlusIcon className="w-4 h-4" />}
                    onPress={handleAddRow}
                    className="mt-4 w-fit"
                  >
                    Add Row
                  </Button>
                </CardBody>
              </Card>
            </DrawerBody>
            <DrawerFooter className="border-t border-gray-200 dark:border-gray-700">
              <Button variant="flat" onPress={onClose}>
                Cancel
              </Button>
              <Button color="primary" onPress={handleSave} isLoading={isSaving}>
                Save Changes
              </Button>
            </DrawerFooter>
          </>
        ) : (
          <div className="flex justify-center items-center h-full">
            <p className="text-gray-500">Config not found</p>
          </div>
        )}
      </DrawerContent>
    </Drawer>
    <AlertModal
      isOpen={!!alertMessage}
      onClose={() => setAlertMessage(null)}
      title="Error"
      message={alertMessage || ""}
      buttonColor="danger"
    />
    </>
  );
}
