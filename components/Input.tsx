import React from "react";
import { TextInputProps } from "react-native";
import { Input as DSInput } from '../design-system/components/Input';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export function Input({ label, error, style, ...props }: InputProps) {

  // define cor baseada no label
  const getBackgroundColor = () => {
    if (label?.toLowerCase().includes('email')) {
      return '#6366f1'; // roxo
    }
    if (label?.toLowerCase().includes('senha')) {
      return '#22c55e'; // verde
    }
    return '#e5e7eb'; // fallback
  };

  return (
    <DSInput
      label={label}
      error={error}
      style={[
        {
          backgroundColor: getBackgroundColor(),
          borderRadius: 14,
          paddingHorizontal: 16,
          color: '#fff', // texto branco
        },
        style
      ]}
      placeholderTextColor="#e5e7eb"
      {...props}
    />
  );
}