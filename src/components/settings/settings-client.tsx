"use client";

import {LLMSettings} from "@/components/settings/llm-settings";
import {DataManager} from "@/components/settings/data-manager";
import {AudioSettings} from "@/components/settings/audio-settings";
import {AudioDownloadCard} from "@/components/settings/audio-download-card";

/**
 * عميل صفحة الإعدادات:
 * إعدادات الصوت + الذكاء الاصطناعي + إدارة البيانات والنسخ الاحتياطي
 */
export function SettingsClient() {
  return (
    <div className="space-y-6">
      <AudioSettings />
      <AudioDownloadCard />
      <LLMSettings />
      <DataManager />
    </div>
  );
}
