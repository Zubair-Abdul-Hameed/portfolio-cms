// portfolio-cms\frontend\admin\src\app\pages\About.jsx

import { FormField } from "../../ui/FormField";
import { useState } from "react";

export function About() {
  const [hobbiesText, setHobbiesText] = useState("");
  const [formData, setFormData] = useState({
    bio: "",
    bioHeading: "",
    cvUrl: "",
    fullName: "",
    githubUrl: "",
    hobbies: [],
    linkedinUrl: "",
    oneLiner: "",
    resumeUrl: "",
    email: "",
    title: "",
    xUrl: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleHobbiesChange = (e) => {
    const value = e.target.value;
    setHobbiesText(value);

    setFormData((prev) => ({
      ...prev,
      hobbies: value
        .split(",")
        .map((hobby) => hobby.trim())
        .filter(Boolean),
    }));
  };

  return (
    <>
      <div className="bg-bg min-h-screen p-6">
        <h1 className="text-text">Welcome to About page</h1>
        <FormField
          type="text"
          name="fullName"
          labelText="Name"
          needed
          required
          maxLength={60}
          state={formData.fullName}
          onStateChange={handleChange}
        />
        <FormField
          type="text"
          name="title"
          labelText="Title"
          needed
          required
          maxLength={60}
          state={formData.title}
          onStateChange={handleChange}
        />
        <FormField
          type="text"
          name="oneLiner"
          labelText="One-liner"
          needed
          required
          maxLength={160}
          state={formData.oneLiner}
          onStateChange={handleChange}
          hint="(shown in hero)"
        />
        <FormField
          name="bio"
          labelText="Bio"
          needed
          required
          maxLength={1500}
          state={formData.bio}
          onStateChange={handleChange}
          multiline
        />
        <FormField
          type="text"
          name="hobbies"
          labelText="Hobbies"
          state={hobbiesText}
          onStateChange={handleHobbiesChange}
          hint="(separate with commas)"
          placeholder="e.g devil may cry 3, anime, spider-man"
        />
      </div>
    </>
  );
}
