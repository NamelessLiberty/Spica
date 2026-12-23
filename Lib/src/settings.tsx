"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, IconBell, IconSettings } from "@NamelessLiberty/hephaestus"
import { AppNotificationsSettings, type AppSettingsTab } from "@NamelessLiberty/eleuthia-lib/react"

function SpicaGeneralSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Spica Settings</CardTitle>
        <CardDescription>Configure preferences for Spica.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        No Spica-specific settings configured yet.
      </CardContent>
    </Card>
  )
}

function SpicaNotificationsSettings() {
  return <AppNotificationsSettings appId="spica" appName="Spica" />
}

export const settingsTabs: AppSettingsTab[] = [
  {
    id: "general",
    label: "General",
    icon: <IconSettings className="size-4" />,
    component: SpicaGeneralSettings,
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: <IconBell className="size-4" />,
    component: SpicaNotificationsSettings,
  },
]

export default settingsTabs
