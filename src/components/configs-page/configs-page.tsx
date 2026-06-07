import React, { useMemo, useState, useEffect, useCallback } from "react";
import { AgGridReact } from "ag-grid-react";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import { themeAlpine, colorSchemeDark } from "ag-grid-community";
import { useTheme } from "next-themes";
import { Button, Tooltip, Chip } from "@heroui/react";
import { EyeIcon, PencilSquareIcon } from "@heroicons/react/24/outline";
import { getWithAuth } from "../../utils";
import { AtlasConfig } from "../../types";
import ConfigDetailDrawer from "./config-detail-drawer";
import ConfigEditDrawer from "./config-edit-drawer";

export interface ConfigsPageProps {
  apiEndpoint: string;
}

const OptionsCellRenderer = (params: ICellRendererParams<AtlasConfig>) => {
  const options = params.value as Record<string, string>;
  if (!options || Object.keys(options).length === 0) return <span className="text-gray-400">No options</span>;

  const entries = Object.entries(options);
  return (
    <div className="space-x-1">
      {entries.slice(0, 3).map(([key, label]) => (
        <Chip key={key} size="sm" variant="flat">
          {label}
        </Chip>
      ))}
      {entries.length > 3 && (
        <Chip size="sm" variant="flat" color="default">
          +{entries.length - 3} more
        </Chip>
      )}
    </div>
  );
};

export default function ConfigsPage({ apiEndpoint }: ConfigsPageProps) {
  const [isClient, setIsClient] = useState(false);
  const [rowData, setRowData] = useState<AtlasConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);
  const [selectedEntityType, setSelectedEntityType] = useState<string | undefined>(undefined);
  const [selectedFieldName, setSelectedFieldName] = useState<string | undefined>(undefined);
  const { resolvedTheme } = useTheme();

  const handleViewConfig = useCallback((entityType: string, fieldName: string) => {
    setSelectedEntityType(entityType);
    setSelectedFieldName(fieldName);
    setIsDrawerOpen(true);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setIsDrawerOpen(false);
    setSelectedEntityType(undefined);
    setSelectedFieldName(undefined);
  }, []);

  const handleEditConfig = useCallback((entityType: string, fieldName: string) => {
    setSelectedEntityType(entityType);
    setSelectedFieldName(fieldName);
    setIsEditDrawerOpen(true);
  }, []);

  const handleCloseEditDrawer = useCallback(() => {
    setIsEditDrawerOpen(false);
    setSelectedEntityType(undefined);
    setSelectedFieldName(undefined);
  }, []);

  const fetchConfigs = useCallback(async () => {
    try {
      const response = await getWithAuth(`${apiEndpoint}/`);
      if (response.ok) {
        const data = await response.json();
        setRowData(data);
      }
    } catch (error) {
      console.error("Failed to fetch configs:", error);
    } finally {
      setLoading(false);
    }
  }, [apiEndpoint]);

  useEffect(() => {
    setIsClient(true);
    fetchConfigs();
  }, [fetchConfigs]);

  const ActionsCellRenderer = useCallback((params: ICellRendererParams<AtlasConfig>) => {
    const data = params.data;
    if (!data) return null;
    return (
      <div className="h-full flex items-center gap-2">
        <Tooltip content="View" delay={1000}>
          <Button isIconOnly size="sm" variant="flat" color="primary" onPress={() => handleViewConfig(data.entity_type, data.field_name)}>
            <EyeIcon className="w-4 h-4" />
          </Button>
        </Tooltip>
        <Tooltip content="Edit" delay={1000}>
          <Button isIconOnly size="sm" variant="flat" color="warning" onPress={() => handleEditConfig(data.entity_type, data.field_name)}>
            <PencilSquareIcon className="w-4 h-4" />
          </Button>
        </Tooltip>
      </div>
    );
  }, [handleViewConfig, handleEditConfig]);

  const gridTheme = resolvedTheme === "dark" ? themeAlpine.withPart(colorSchemeDark) : themeAlpine;

  const columnDefs = useMemo<ColDef<AtlasConfig>[]>(() => [
    { headerName: "Actions", cellRenderer: ActionsCellRenderer, width: 120, minWidth: 120, maxWidth: 120, flex: 0, resizable: false, sortable: false, filter: false, cellClass: "pt-1" },
    { field: "entity_type", headerName: "Entity Type", filter: true, sortable: true, sort: "asc", width: 120 },
    { field: "field_name", headerName: "Field Name", filter: true, sortable: true, width: 150 },
    { field: "options", headerName: "Options", cellRenderer: OptionsCellRenderer, filter: false, sortable: false, width: 300, autoHeight: true },
    { field: "update_time", headerName: "Last Updated", filter: true, sortable: true, width: 180, valueFormatter: (params) => params.value ? new Date(params.value).toLocaleString() : "" },
  ], [ActionsCellRenderer]);

  const defaultColDef = useMemo<ColDef>(() => ({
    flex: 1,
    minWidth: 80,
    resizable: true,
  }), []);

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col overflow-hidden">
      <div className="p-4">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-gray-500 text-sm">Manage system configurations</p>
      </div>
      {isClient && (
        <div className="flex-1 overflow-hidden">
          <AgGridReact<AtlasConfig>
            theme={gridTheme}
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            animateRows={true}
            pagination={true}
            paginationPageSize={20}
            loading={loading}
            enableCellTextSelection={true}
            ensureDomOrder={true}
          />
        </div>
      )}
      <ConfigDetailDrawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        entityType={selectedEntityType}
        fieldName={selectedFieldName}
        apiEndpoint={apiEndpoint}
      />
      <ConfigEditDrawer
        isOpen={isEditDrawerOpen}
        onClose={handleCloseEditDrawer}
        entityType={selectedEntityType}
        fieldName={selectedFieldName}
        onSaved={fetchConfigs}
        apiEndpoint={apiEndpoint}
      />
    </div>
  );
}
