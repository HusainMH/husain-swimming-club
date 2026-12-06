import type { InputHTMLAttributes } from "react";
import { Icon } from "./Icon";

/** 52px text field with a real label and a fix-it error line. 17px text so phones don't zoom. */
export function Field({
  id,
  label,
  error,
  ...input
}: { id: string; label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="stack g6">
      <label className="label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className={`input${error ? " is-err" : ""}`}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        {...input}
      />
      {error && (
        <div className="err" id={`${id}-err`}>
          <Icon name="alert" size={16} />
          {error}
        </div>
      )}
    </div>
  );
}
