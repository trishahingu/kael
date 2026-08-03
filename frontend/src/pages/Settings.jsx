import useThemeStore from "../store/themeStore";
import { useState, useEffect } from "react";
import {
  FiUser,
  FiCpu,
  FiMoon,
  FiDatabase,
  FiShield,
  FiSave,
} from "react-icons/fi";

import {
  getSettings,
  updateSettings,
} from "../services/settingsService";

export default function Settings() {
  const [settings, setSettings] = useState({
    fullName: "",
    email: "",
    aiModel: "Gemini",
    responseStyle: "Balanced",
    theme: "Dark",
    memoryEnabled: true,
    autoSaveMemory: true,
  });

  const [saved, setSaved] = useState(false);
  const { setTheme } = useThemeStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await getSettings();

      setSettings({
        fullName: "",
        email: "",
        aiModel: data.ai_model,
        responseStyle: data.response_style,
        theme: data.theme,
        memoryEnabled: data.memory_enabled,
        autoSaveMemory: data.auto_save_memory,
      });
      setTheme(data.theme);

    } catch (error) {
      console.error("Failed to load settings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setSettings((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    setSaved(false);
  };

  const handleSave = async () => {
    try {
      await updateSettings({
        ai_model: settings.aiModel,
        response_style: settings.responseStyle,
        theme: settings.theme,
        memory_enabled: settings.memoryEnabled,
        auto_save_memory: settings.autoSaveMemory,
      });
      setTheme(settings.theme);
      setSaved(true);

      setTimeout(() => {
        setSaved(false);
      }, 2000);

    } catch (error) {
      console.error(error);
      alert("Failed to save settings.");
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center bg-slate-950 text-white">
        <h2 className="text-2xl font-semibold">
          Loading Settings...
        </h2>
      </div>
    );
  }

  return (
        <div className="min-h-full bg-slate-950 p-8 text-white">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Settings</h1>

        <p className="mt-2 text-gray-400">
          Manage your KAEL preferences and account settings.
        </p>
      </div>

      <div className="space-y-6">

        {/* Profile */}
        <SettingsCard
          icon={<FiUser />}
          title="Profile"
          description="Manage your personal account information."
        >
          <div className="grid gap-5 md:grid-cols-2">

            <InputField
              label="Full Name"
              name="fullName"
              value={settings.fullName}
              onChange={handleChange}
              placeholder="Enter your name"
            />

            <InputField
              label="Email Address"
              name="email"
              type="email"
              value={settings.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />

          </div>
        </SettingsCard>

        {/* AI Preferences */}
        <SettingsCard
          icon={<FiCpu />}
          title="AI Preferences"
          description="Customize how KAEL responds."
        >
          <div className="grid gap-5 md:grid-cols-2">

            <SelectField
              label="AI Model"
              name="aiModel"
              value={settings.aiModel}
              onChange={handleChange}
              options={["Gemini"]}
            />

            <SelectField
              label="Response Style"
              name="responseStyle"
              value={settings.responseStyle}
              onChange={handleChange}
              options={[
                "Concise",
                "Balanced",
                "Detailed",
              ]}
            />

          </div>
        </SettingsCard>

        {/* Appearance */}
        <SettingsCard
          icon={<FiMoon />}
          title="Appearance"
          description="Customize the look and feel."
        >
          <SelectField
            label="Theme"
            name="theme"
            value={settings.theme}
            onChange={handleChange}
            options={[
              "Dark",
              "Light",
              "System",
            ]}
          />
        </SettingsCard>

        {/* Memory */}
        <SettingsCard
          icon={<FiDatabase />}
          title="Memory"
          description="Control how KAEL uses long-term memory."
        >

          <ToggleSetting
            title="Enable Memory"
            description="Use saved memories during conversations."
            name="memoryEnabled"
            checked={settings.memoryEnabled}
            onChange={handleChange}
          />

          <div className="my-4 border-t border-slate-800"></div>

          <ToggleSetting
            title="Automatically Save Memories"
            description="Allow KAEL to automatically remember useful information."
            name="autoSaveMemory"
            checked={settings.autoSaveMemory}
            onChange={handleChange}
          />

        </SettingsCard>

        {/* Security */}
        <SettingsCard
          icon={<FiShield />}
          title="Security"
          description="Account security options."
        >

          <div className="flex gap-4">

            <button className="rounded-lg border border-slate-700 bg-slate-800 px-5 py-3 hover:border-cyan-500">
              Change Password
            </button>

            <button className="rounded-lg border border-red-500 bg-red-500/10 px-5 py-3 text-red-400 hover:bg-red-500/20">
              Delete Account
            </button>

          </div>

        </SettingsCard>

      </div>

      <div className="mt-8 flex items-center justify-end gap-4">

        {saved && (
          <span className="text-green-400">
            ✓ Settings Saved
          </span>
        )}

        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 font-semibold hover:bg-cyan-600"
        >
          <FiSave />
          Save Changes
        </button>

      </div>

    </div>
  );
}

function SettingsCard({
  icon,
  title,
  description,
  children,
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

      <div className="mb-6 flex items-start gap-4">

        <div className="rounded-xl bg-cyan-500/10 p-3 text-xl text-cyan-400">
          {icon}
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            {title}
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            {description}
          </p>
        </div>

      </div>

      {children}

    </div>
  );
}

function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
}) {
  return (
    <div>

      <label className="mb-2 block text-sm text-gray-300">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-500"
      />

    </div>
  );
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
}) {
  return (
    <div>

      <label className="mb-2 block text-sm text-gray-300">
        {label}
      </label>

      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-500"
      >
        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>

    </div>
  );
}

function ToggleSetting({
  title,
  description,
  name,
  checked,
  onChange,
}) {
  return (
    <div className="flex items-center justify-between">

      <div>

        <p className="font-medium">
          {title}
        </p>

        <p className="mt-1 text-sm text-gray-400">
          {description}
        </p>

      </div>

      <label className="relative inline-flex cursor-pointer items-center">

        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
          className="peer sr-only"
        />

        <div className="h-6 w-11 rounded-full bg-slate-700 peer-checked:bg-cyan-500 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all peer-checked:after:translate-x-full"></div>

      </label>

    </div>
  );
}