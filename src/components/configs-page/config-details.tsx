import React from "react";
import {
  Card,
  CardBody,
  CardHeader,
} from "@heroui/react";
import { AtlasConfig } from "../../types";

interface ConfigDetailsProps {
  config: AtlasConfig;
}

export default function ConfigDetails({ config }: ConfigDetailsProps) {
  const options = config.options || {};
  const entries = Object.entries(options);

  return (
    <>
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

      {/* Options */}
      <Card className="mb-4">
        <CardHeader className="bg-gray-100 dark:bg-gray-800 px-4 py-3">
          <h2 className="text-base font-medium">Options ({entries.length})</h2>
        </CardHeader>
        <CardBody className="px-4 py-0">
          {entries.length > 0 ? (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {entries.map(([key, label]) => (
                <div key={key} className="grid grid-cols-2 gap-4 py-3">
                  <span className="text-gray-500 font-mono text-sm break-all">{key}</span>
                  <span className="text-sm break-words">{label}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-4 text-gray-500">No options configured</p>
          )}
        </CardBody>
      </Card>

      {/* Audit Info */}
      <Card className="mb-4">
        <CardHeader className="bg-gray-100 dark:bg-gray-800 px-4 py-3">
          <h2 className="text-base font-medium">Audit Info</h2>
        </CardHeader>
        <CardBody className="px-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">Created By</p>
              <p className="font-medium">{config.creater_name || "-"}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Created At</p>
              <p className="font-medium">{config.create_time ? new Date(config.create_time).toLocaleString() : "-"}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Updated By</p>
              <p className="font-medium">{config.updater_name || "-"}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Updated At</p>
              <p className="font-medium">{config.update_time ? new Date(config.update_time).toLocaleString() : "-"}</p>
            </div>
          </div>
        </CardBody>
      </Card>
    </>
  );
}
