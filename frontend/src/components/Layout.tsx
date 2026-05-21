import { Link, useLocation } from "react-router-dom";
import {
  PanelHeader,
  PanelHeaderBack,
  SplitLayout,
  SplitCol,
  Tabbar,
  TabbarItem,
  View,
} from "@vkontakte/vkui";
import {
  Icon28BookOutline,
  Icon28CompassOutline,
  Icon28HomeOutline,
  Icon28MoneyCircleOutline,
} from "@vkontakte/icons";
import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

const tabs = [
  { path: "/", label: "Главная", icon: Icon28HomeOutline },
  { path: "/catalog", label: "Курсы", icon: Icon28BookOutline },
  { path: "/roadmaps", label: "Roadmaps", icon: Icon28CompassOutline },
  { path: "/support", label: "Поддержать", icon: Icon28MoneyCircleOutline },
];

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const showBack = location.pathname !== "/";

  return (
    <SplitLayout>
      <SplitCol width="100%" maxWidth="960px" spaced>
        <View activePanel="main">
          <PanelHeader
            before={showBack ? <PanelHeaderBack onClick={() => history.back()} /> : undefined}
          >
            Akacia
          </PanelHeader>
          {children}
        </View>
        <Tabbar>
          {tabs.map(({ path, label, icon: Icon }) => (
            <TabbarItem
              key={path}
              selected={location.pathname === path || location.pathname.startsWith(`${path}/`)}
              text={label}
              Component={Link}
              to={path}
            >
              <Icon />
            </TabbarItem>
          ))}
        </Tabbar>
      </SplitCol>
    </SplitLayout>
  );
}
