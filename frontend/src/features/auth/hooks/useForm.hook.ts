import { useState } from "react";

export default function useForm<FormDTO>(
  initialValues: FormDTO,
  submitHandler: (credentials: FormDTO) => void,
) {
  const [formCredentials, setFormCredentials] =
    useState<FormDTO>(initialValues);
  async function handleSubmit(
    e: React.SubmitEvent<HTMLFormElement>,
  ): Promise<void> {
    e.preventDefault();
    submitHandler(formCredentials);
  }

  const updateFormCredentials = (updatedCredentials: Partial<FormDTO>) => {
    setFormCredentials((prev) => ({
      ...prev,
      ...updatedCredentials,
    }));
  };
  const resetForm = () => {
    setFormCredentials(initialValues);
  };

  return {
    formCredentials,
    updateFormCredentials,
    resetForm,
    handleSubmit,
  };
}
