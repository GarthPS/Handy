import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSettings } from "../../hooks/useSettings";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { SettingContainer } from "../ui/SettingContainer";

interface TextReplacementRulesProps {
  descriptionMode?: "inline" | "tooltip";
  grouped?: boolean;
}

export const TextReplacementRules: React.FC<TextReplacementRulesProps> =
  React.memo(({ descriptionMode = "tooltip", grouped = false }) => {
    const { t } = useTranslation();
    const { getSetting, updateSetting, isUpdating } = useSettings();
    const [pattern, setPattern] = useState("");
    const [replacement, setReplacement] = useState("");
    const rules = getSetting("text_replacement_rules") ?? [];
    const updating = isUpdating("text_replacement_rules");

    const handleAddRule = async () => {
      if (!pattern || updating) return;

      const nextRules = [...rules, { pattern, replacement }];
      await updateSetting("text_replacement_rules", nextRules);
      if (getSetting("text_replacement_rules")?.length === nextRules.length) {
        setPattern("");
        setReplacement("");
      }
    };

    const handleRemoveRule = (indexToRemove: number) => {
      void updateSetting(
        "text_replacement_rules",
        rules.filter((_, index) => index !== indexToRemove),
      );
    };

    return (
      <SettingContainer
        title={t("settings.advanced.textReplacementRules.title")}
        description={t("settings.advanced.textReplacementRules.description")}
        descriptionMode={descriptionMode}
        grouped={grouped}
        layout="stacked"
      >
        <div className="flex flex-wrap items-center gap-2">
          <Input
            type="text"
            className="min-w-40 flex-1"
            value={pattern}
            onChange={(event) => setPattern(event.target.value)}
            placeholder={t("settings.advanced.textReplacementRules.pattern")}
            aria-label={t("settings.advanced.textReplacementRules.pattern")}
            variant="compact"
            disabled={updating}
          />
          <Input
            type="text"
            className="min-w-40 flex-1"
            value={replacement}
            onChange={(event) => setReplacement(event.target.value)}
            placeholder={t(
              "settings.advanced.textReplacementRules.replacement",
            )}
            aria-label={t("settings.advanced.textReplacementRules.replacement")}
            variant="compact"
            disabled={updating}
          />
          <Button
            type="button"
            onClick={() => void handleAddRule()}
            disabled={!pattern || updating}
            size="md"
          >
            {t("settings.advanced.textReplacementRules.add")}
          </Button>
        </div>
        {rules.length > 0 && (
          <ul className="mt-2 space-y-1">
            {rules.map((rule, index) => (
              <li
                key={`${index}:${rule.pattern}`}
                className="flex min-w-0 items-center gap-2 rounded-md bg-wash px-2 py-1 text-sm"
              >
                <code className="min-w-0 flex-1 break-all">{rule.pattern}</code>
                <span aria-hidden="true">→</span>
                <code className="min-w-0 flex-1 break-all">
                  {rule.replacement}
                </code>
                <Button
                  type="button"
                  onClick={() => handleRemoveRule(index)}
                  disabled={updating}
                  variant="danger-ghost"
                  size="sm"
                  aria-label={t(
                    "settings.advanced.textReplacementRules.remove",
                    {
                      pattern: rule.pattern,
                    },
                  )}
                >
                  ×
                </Button>
              </li>
            ))}
          </ul>
        )}
      </SettingContainer>
    );
  });
