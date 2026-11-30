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
      className={`w-full ${tc.stageBg} p-3.5 transition-colors duration-200 flex items-center justify-center min-h-[190px]`}
    >
      <div
        className={`w-full transition-all duration-300 ${
          settings.viewport === 'mobile'
            ? 'max-w-[320px]'
            : settings.viewport === 'tablet'
            ? 'max-w-[520px]'
            : 'max-w-full'
        }`}
      >
        <div
          className={`w-full ${tc.cardBg} ${tc.cardBorder} ${tc.radiusClass} ${tc.padClass} transition-all`}
        >
          {renderByGroup()}
        </div>
      </div>
    </div>
  );
};
