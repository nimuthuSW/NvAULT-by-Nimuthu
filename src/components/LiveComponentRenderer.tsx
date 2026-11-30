import React from 'react';
import { PlaygroundSettings, VaultComponent } from '../data/registry';
import { resolveThemeClasses } from '../utils/themeEngine';
import { GroupARenderer } from '../archetypes/GroupA_InputsButtonsNav';
import { GroupBRenderer } from '../archetypes/GroupB_CardsDataCharts';
import { GroupCRenderer } from '../archetypes/GroupC_OverlaysMarketingAuth';
import { GroupDRenderer } from '../archetypes/GroupD_EcommerceAiFeedback';

interface LivePreviewProps {
  component: VaultComponent;
  settings: PlaygroundSettings;
}

export const LiveComponentRenderer: React.FC<LivePreviewProps> = ({ component, settings }) => {
  const tc = resolveThemeClasses(component, settings);
  const isMobile = settings.viewport === 'mobile';
  const isTablet = settings.viewport === 'tablet';

  const renderByGroup = () => {
    switch (component.category) {
      case 'inputs':
      case 'buttons':
      case 'navigation':
        return <GroupARenderer component={component} settings={settings} />;

      case 'cards':
      case 'data-display':
      case 'charts':
        return <GroupBRenderer component={component} settings={settings} />;

      case 'overlays':
      case 'marketing':
      case 'auth':
        return <GroupCRenderer component={component} settings={settings} />;

      case 'ecommerce':
      case 'ai-chat':
      case 'feedback-states':
      default:
        return <GroupDRenderer component={component} settings={settings} />;
    }
  };

  return (
    <div
      className={`w-full ${tc.stageBg} p-3 transition-colors duration-200 flex items-center justify-center min-h-[190px] overflow-hidden`}
    >
      <div
        data-viewport={settings.viewport}
        className={`@container nv-viewport-frame w-full min-w-0 transition-all duration-300 mx-auto ${
          isMobile
            ? 'max-w-[300px] nv-mobile-frame'
            : isTablet
            ? 'max-w-[500px]'
            : 'max-w-full'
        }`}
      >
        <div
          className={`w-full min-w-0 max-w-full overflow-x-auto overflow-y-hidden ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${
            isMobile ? 'p-3' : tc.padClass
          } transition-all`}
        >
          <div className="w-full min-w-0 max-w-full">
            {renderByGroup()}
          </div>
        </div>
      </div>
    </div>
  );
};
