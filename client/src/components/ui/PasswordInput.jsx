import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Input from "./Input";

export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Input
        {...props}
        type={visible ? "text" : "password"}
        className="pr-12"
      />

      <button
        type="button"
        onClick={() => setVisible(!visible)}
        aria-label={
          visible ? "Hide password" : "Show password"
        }
        className="absolute right-3 top-9 text-muted hover:text-foreground"
      >
        {visible ? (
          <EyeOff size={17} />
        ) : (
          <Eye size={17} />
        )}
      </button>
    </div>
  );
}