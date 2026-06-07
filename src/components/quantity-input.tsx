"use client";

import React from "react";
import { Button } from "@heroui/react";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";

export interface QuantityInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
}

export default function QuantityInput({
  value,
  onChange,
  min = 0,
  max = 99,
  disabled = false,
}: QuantityInputProps) {
  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  return (
    <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
      <Button
        isIconOnly
        size="sm"
        variant="light"
        onPress={handleDecrement}
        isDisabled={value <= min || disabled}
        className="rounded-r-none"
      >
        <MinusIcon className="w-4 h-4" />
      </Button>
      <span className="w-10 text-center text-sm font-medium">{value}</span>
      <Button
        isIconOnly
        size="sm"
        variant="light"
        onPress={handleIncrement}
        isDisabled={value >= max || disabled}
        className="rounded-l-none"
      >
        <PlusIcon className="w-4 h-4" />
      </Button>
    </div>
  );
}
