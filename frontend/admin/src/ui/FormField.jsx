// portfolio-cms\frontend\admin\src\ui\FormField.jsx

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

function ToggleShowPassword({ onVisibilityChange, isVisible }) {
  return (
    <button
      type="button"
      className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-muted"
      onClick={() => onVisibilityChange(!isVisible)}
    >
      {isVisible ? <EyeOff /> : <Eye />}
    </button>
  );
}

export function FormField({
  name,
  type,
  labelText,
  hint,
  needed,
  placeholder,
  multiline,
  rows = 5,
  required,
  state,
  maxLength,
  onStateChange,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const InputElement = multiline ? "textarea" : "input";
  return (
    <div className="flex flex-col gap-y-2.5 mb-5">
      <div className="flex gap-x-2.5 items-end">
        <label
          htmlFor={name}
          className="text-muted font-mono text-xs leading-3.5 "
        >
          {labelText}
        </label>
        {hint && (
          <span className="text-muted-2 font-mono text-xs leading-3.5 ">
            {hint}
          </span>
        )}
        {needed && !String(state).trim() && (
          <span className=" px-2.5  rounded-xl border border-my-amber text-my-amber bg-my-amber-dim text-xs font-mono">
            needed
          </span>
        )}
      </div>
      <div className="relative">
        <InputElement
          type={type !== "password" ? type : isVisible ? "text" : "password"}
          name={name}
          maxLength={maxLength}
          id={name}
          rows={multiline ? rows : undefined}
          required={required}
          placeholder={placeholder}
          value={state}
          //react automatically passes e to onStateChange
          onChange={onStateChange}
          className="pl-4 pr-12 py-3 w-full bg-bg text-xs border border-border text-text rounded-lg focus:outline focus:outline-offset-2 focus:outline-my-teal transition duration-200 ease-out autofill:[-webkit-text-fill-color:#e8edf4] autofill:caret-text autofill:[-webkit-box-shadow:inset_0_0_0_1000px_#141b24] autofill:[box-shadow:inset_0_0_0_1000px_#141b24]"
        />
        {type === "password" && (
          <ToggleShowPassword
            onVisibilityChange={setIsVisible}
            isVisible={isVisible}
          />
        )}
      </div>
    </div>
  );
}

// import { Eye, EyeOff } from "lucide-react";
// import { useState } from "react";

// function ToggleShowPassword({ onVisibilityChange, isVisible }) {
//   return (
//     <button
//       type="button"
//       className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-muted"
//       onClick={() => onVisibilityChange(!isVisible)}
//     >
//       {isVisible ? <EyeOff /> : <Eye />}
//     </button>
//   );
// }

// export function FormField({
//   name,
//   type,
//   labelText,
//   hint,
//   needed,
//   multiline,
//   rows = 5,
//   state,
//   onStateChange,
//   ...rest
// }) {
//   const [isVisible, setIsVisible] = useState(false);
//   const InputElement = multiline ? "textarea" : "input";

//   return (
//     <div className="flex flex-col gap-y-2.5 mb-5">
//       <div className="flex gap-x-2.5 items-end">
//         <label
//           htmlFor={name}
//           className="text-muted font-mono text-xs leading-3.5"
//         >
//           {labelText}
//         </label>

//         {hint && (
//           <span className="text-muted-2 font-mono text-xs leading-3.5">
//             {hint}
//           </span>
//         )}

//         {needed && !String(state).trim() && (
//           <span className="px-2.5 rounded-xl border border-my-amber text-my-amber bg-my-amber-dim text-xs font-mono">
//             needed
//           </span>
//         )}
//       </div>

//       <div className="relative">
//         <InputElement
//           {...rest}
//           type={
//             type !== "password"
//               ? type
//               : isVisible
//                 ? "text"
//                 : "password"
//           }
//           name={name}
//           id={name}
//           rows={multiline ? rows : undefined}
//           value={state}
//           onChange={(e) => onStateChange(e)}
//           className="pl-4 pr-12 py-3 w-full bg-bg text-xs border border-border text-text rounded-lg focus:outline focus:outline-offset-2 focus:outline-my-teal transition duration-200 ease-out autofill:[-webkit-text-fill-color:#e8edf4] autofill:caret-text autofill:[-webkit-box-shadow:inset_0_0_0_1000px_#141b24] autofill:[box-shadow:inset_0_0_0_1000px_#141b24]"
//         />

//         {type === "password" && (
//           <ToggleShowPassword
//             onVisibilityChange={setIsVisible}
//             isVisible={isVisible}
//           />
//         )}
//       </div>
//     </div>
//   );
// }
