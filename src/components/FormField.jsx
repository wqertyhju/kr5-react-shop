function FormField({ label, name, type = 'text', value, error, onChange, isTextarea = false }) {
  const fieldId = `field-${name}`;
  const errorId = `error-${name}`;

  return (
    <div className="form-field">
      <label htmlFor={fieldId}>{label}</label>

      {isTextarea ? (
        <textarea
          id={fieldId}
          name={name}
          value={value}
          onChange={onChange}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
        />
      ) : (
        <input
          id={fieldId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
        />
      )}

      {error && (
        <p className="form-field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
