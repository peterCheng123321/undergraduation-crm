"use client";

import { useResponsive } from "@/hooks/use-responsive";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Smartphone, Tablet, Monitor, RotateCcw } from "lucide-react";

export function ResponsiveDemo() {
  const responsive = useResponsive();

  const getDeviceIcon = () => {
    if (responsive.isMobile) return <Smartphone className="h-5 w-5 text-blue-500" />;
    if (responsive.isTablet) return <Tablet className="h-5 w-5 text-green-500" />;
    return <Monitor className="h-5 w-5 text-purple-500" />;
  };

  const getDeviceType = () => {
    if (responsive.isMobile) return "Mobile";
    if (responsive.isTablet) return "Tablet";
    return "Desktop";
  };

  return (
    <Card className="responsive-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 responsive-text-lg">
          {getDeviceIcon()}
          Responsive Demo
        </CardTitle>
      </CardHeader>
      <CardContent className="responsive-p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-2">
            <h3 className="font-medium responsive-text-base">Device Info</h3>
            <Badge variant="outline" className="text-sm">
              {getDeviceType()} ({responsive.width}×{responsive.height})
            </Badge>
            <p className="text-sm text-muted-foreground">
              Orientation: {responsive.orientation}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-medium responsive-text-base">Scaling Factors</h3>
            <div className="text-sm space-y-1">
              <div>Scale: {responsive.scaleFactor.toFixed(2)}</div>
              <div>Spacing: {responsive.spacingScale.toFixed(2)}</div>
              <div>Font: {responsive.fontScale.toFixed(2)}</div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-medium responsive-text-base">Features</h3>
            <div className="flex flex-wrap gap-1">
              <Badge variant="secondary" className="text-xs">
                Auto-responsive
              </Badge>
              <Badge variant="secondary" className="text-xs">
                Manual controls
              </Badge>
              <Badge variant="secondary" className="text-xs">
                Touch-friendly
              </Badge>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <p className="text-sm responsive-text-sm">
            <strong>Try it:</strong> Resize your browser window or use the responsive settings button
            (top-right) to manually adjust the website scaling. The layout automatically adapts
            to different screen sizes and device types.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}


