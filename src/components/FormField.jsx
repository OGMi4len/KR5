import { cloneElement } from 'react'

export default function FormField({ id, label, error, children }) {
  return <div className="field">
    <label htmlFor={id}>{label}</label>
    {cloneElement(children, {
      id,
      name: id,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${id}-error` : undefined,
    })}
    {error && <span className="field-error" id={`${id}-error`}>{error}</span>}
  </div>
}
