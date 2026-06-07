import React, { useState, useEffect, useCallback } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  Button,
  Spinner,
} from "@heroui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { getWithAuth } from "../../utils";
import { AtlasConfig } from "../../types";
import ConfigDetails from "./config-details";

interface ConfigDetailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entityType?: string;
  fieldName?: string;
  apiEndpoint: string;
}

export default function ConfigDetailDrawer({
  isOpen,
  onClose,
  entityType,
  fieldName,
  apiEndpoint,
}: ConfigDetailDrawerProps) {
  const [config, setConfig] = useState<AtlasConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchConfig = useCallback(async () => {
    if (!entityType || !fieldName) return;
    setIsLoading(true);
    try {
      const response = await getWithAuth(`${apiEndpoint}/${entityType}/${fieldName}`);
      if (response.ok) {
        const data = await response.json();
        setConfig(data);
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

  return (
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
                <h1 className="text-xl font-semibold">Config</h1>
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
              <ConfigDetails config={config} />
            </DrawerBody>
          </>
        ) : (
          <div className="flex justify-center items-center h-full">
            <p className="text-gray-500">Config not found</p>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}
