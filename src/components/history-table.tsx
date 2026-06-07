"use client";

import React, { useMemo } from "react";
import { Spinner } from "@heroui/react";
import { AgGridReact } from "ag-grid-react";
import { ColDef } from "ag-grid-community";
import { themeAlpine, colorSchemeDark } from "ag-grid-community";
import { useTheme } from "next-themes";
import type { History } from "../types/history";

export interface HistoryTableProps {
  history: History[];
  loading: boolean;
  emptyMessage?: string;
}

export default function HistoryTable({
  history,
  loading,
  emptyMessage = "No history found",
}: HistoryTableProps) {
  const { resolvedTheme } = useTheme();
  const gridTheme =
    resolvedTheme === "dark" ? themeAlpine.withPart(colorSchemeDark) : themeAlpine;

  const columnDefs = useMemo<ColDef<History>[]>(
    () => [
      { field: "action", headerName: "Action", filter: true, sortable: true, width: 200 },
      { field: "description", headerName: "Description", filter: true, sortable: true, flex: 1 },
      { field: "creater_name", headerName: "By", filter: true, sortable: true, width: 150 },
      {
        field: "create_time",
        headerName: "Date",
        filter: true,
        sortable: true,
        width: 180,
        valueFormatter: (params) =>
          params.value ? new Date(params.value).toLocaleString() : "",
      },
    ],
    []
  );

  const defaultColDef = useMemo<ColDef>(
    () => ({
      resizable: true,
    }),
    []
  );

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <Spinner size="md" />
      </div>
    );
  }

  if (history.length === 0) {
    return <p className="text-gray-500 text-center py-8">{emptyMessage}</p>;
  }

  return (
    <AgGridReact<History>
      theme={gridTheme}
      rowData={history}
      columnDefs={columnDefs}
      defaultColDef={defaultColDef}
      domLayout="autoHeight"
      enableCellTextSelection={true}
      ensureDomOrder={true}
    />
  );
}
