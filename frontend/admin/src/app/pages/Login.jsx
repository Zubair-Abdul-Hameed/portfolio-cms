// portfolio-cms\frontend\admin\src\app\pages\Login.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import MyLogo from "../../assets/mylogo.jpg";

// We have three states, email, password, isVisible
// 2 new local state hasError, and inProgress.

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

function FormInput({ type, state, onStateChange, labelText, placeHolder }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="flex flex-col gap-y-2.5 mb-5">
      <label
        htmlFor={type}
        className="text-muted font-mono text-xs leading-3.5 block"
      >
        {labelText}
      </label>
      <div className={type !== "email" ? "relative" : ""}>
        <input
          type={
            type === "email"
              ? "email"
              : type === "password" && isVisible
                ? "text"
                : "password"
          }
          name={type}
          id={type}
          required
          placeholder={placeHolder}
          value={state}
          onChange={(e) => onStateChange(e.target.value)}
          className="pl-4 pr-12 py-3 w-full bg-bg text-xs border border-border text-text rounded-lg focus:outline focus:outline-offset-2 focus:outline-my-teal transition duration-200 ease-out autofill:[-webkit-text-fill-color:#e8edf4] autofill:caret-text autofill:[-webkit-box-shadow:inset_0_0_0_1000px_#141b24] autofill:[box-shadow:inset_0_0_0_1000px_#141b24]"
        />
        {type !== "email" && (
          <ToggleShowPassword

            onVisibilityChange={setIsVisible}
            isVisible={isVisible}
          />
        )}
      </div>
    </div>
  );
}

function LoginForm({ onError }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [inProgress, setInProgress] = useState(false);

  const { loginUser } = useAuth();
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault();
    setInProgress(true);
    onError("");
    try {
      await loginUser(email, password);
      navigate("/")
    } catch (err) {
      if (err.response){
        onError(err.response.data?.message ?? "Something went wrong. Please try again.")
      //This is what happens when browser is unable to connect to the server
      //A dedicated inline error component will be made for this later during the polish phase
      //When the browser is unable to connect to the server, it will be rendered
      //There will be a btn in that component to retry
      } else if(err.request) {
        onError("Unable to connect to the server. Check your connection.")
      } else {
        onError("Something went wrong. Please try again.")
      }
    } finally {
      setInProgress(false);
    }
  }

  return (
    <form className="" onSubmit={(e) => handleSubmit(e)}>
      <FormInput
        type="email"
        state={email}
        onStateChange={setEmail}
        labelText="Email"
        placeHolder="you@email.com"
      />
      <FormInput
        type="password"
        state={password}
        onStateChange={setPassword}
        labelText="Password"
        placeHolder="Enter your password"
      />
      {inProgress ? (
        <button disabled className="w-full bg-my-amber-dim font-mono px-6 py-3.5 rounded-xl text-xs font-light mt-2 cursor-not-allowed">
          Logging In...
        </button>
      ) : (
        <button className="w-full bg-my-amber font-mono px-6 py-3.5 rounded-xl text-xs font-light mt-2 hover:-translate-y-0.5 hover:shadow-lg/30 hover:shadow-my-amber transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-my-teal">
          Log In
        </button>
      )}
    </form>
  );
}

function UserDisplay({ error }) {
  return (
    <div className="flex flex-col items-center gap-y-4 mb-8">
      <img
        src={MyLogo}
        alt="My logo"
        className="w-13 h-13 rounded-2xl border border-border"
      />
      <div className="inline-block text-text font-mono font-medium">
        Infi-Knight
      </div>
      <div className="inline-block font-mono text-muted-2 text-xs font-light">
        // admin console
      </div>
      {error && (
        <div className="inline-block font-mono text-danger w-2/3 text-sm font-light text-center rounded-md border-2 border-danger p-1">
          {error}
        </div>
      )}
    </div>
  );
}

function LoginCard() {
  const [error, setError] = useState("");

  return (
    <div className="w-full max-w-sm bg-surface border border-border rounded-2xl md:px-8.75 md:py-9.5 px-6 py-7.5 shadow-2xl">
      <UserDisplay error={error} />
      <LoginForm onError={setError} />
    </div>
  );
}

export function Login() {
  return (
    <div className="flex justify-center items-center bg-bg p-8 min-h-screen font-sans bg-[radial-gradient(ellipse_800px_500px_at_50%_-10%,#2dd9c41a,transparent_60%),radial-gradient(ellipse_600px_400px_at_90%_100%,#8b7cf91a,transparent_60%)]">
      <LoginCard />
    </div>
  );
}
