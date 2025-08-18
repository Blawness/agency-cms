import * as React from "react"
import { cn } from "@/lib/utils"

export interface FormProps {
  children: React.ReactNode
  onSubmit: (data: Record<string, unknown>) => void
  initialValues?: Record<string, unknown>
  className?: string
}

const FormContext = React.createContext<{
  values: Record<string, unknown>
  setValue: (name: string, value: unknown) => void
  errors: Record<string, string>
  setError: (name: string, error: string) => void
} | null>(null)

export function useFormContext() {
  const context = React.useContext(FormContext)
  if (!context) {
    throw new Error("useFormContext must be used within a Form component")
  }
  return context
}

export function Form({ children, onSubmit, initialValues = {}, className }: FormProps) {
  const [values, setValues] = React.useState(initialValues)
  const [errors, setErrors] = React.useState<Record<string, string>>({})


  const setValue = React.useCallback((name: string, value: unknown) => {
    setValues(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }, [errors])

  const setError = React.useCallback((name: string, error: string) => {
    setErrors(prev => ({ ...prev, [name]: error }))
  }, [])

  const handleSubmit = React.useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      await onSubmit(values)
    } catch (error) {
      console.error('Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }, [values, onSubmit])

  const contextValue = React.useMemo(() => ({
    values,
    setValue,
    errors,
    setError,
  }), [values, setValue, errors, setError])

  return (
    <FormContext.Provider value={contextValue}>
      <form onSubmit={handleSubmit} className={cn("space-y-6", className)}>
        {React.Children.map(children, child => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child, {
              value: values[child.props.name] || '',
              onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | unknown) => setValue(child.props.name, (e as React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)?.target?.value || e),
              error: errors[child.props.name] || '',
              ...child.props,
            })
          }
          return child
        })}
      </form>
    </FormContext.Provider>
  )
}

export { Form }
