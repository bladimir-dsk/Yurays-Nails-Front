import { Layout, Grid } from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";

const { Sider, Content } = Layout;
const { useBreakpoint } = Grid;

const SIDER_WIDTH = 250;
const SIDER_WIDTH_COLLAPSED = 84;

export function DashboardLayout() {
  const screens = useBreakpoint();
  const isMobile = !screens.md;

  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setCollapsed(isMobile);
  }, [isMobile]);

  return (
    <Layout style={{ minHeight: "100vh", position: "relative" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        trigger={null}
        width={SIDER_WIDTH}
        collapsedWidth={isMobile ? 0 : SIDER_WIDTH_COLLAPSED}
        breakpoint="md"
        style={{
          height: "100vh",
          position: isMobile ? "fixed" : "sticky",
          top: 0,
          left: 0,
          zIndex: 100,
          display: "flex",
          flexDirection: "column",
          background:
            "linear-gradient(180deg, var(--color-nail-950) 0%, var(--color-nail-900) 55%, var(--color-nail-800) 100%)",
        }}
      >
        {/* Brillo superior sutil */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-40"
          style={{
            background:
              "radial-gradient(60% 100% at 50% 0%, rgba(194,73,125,0.35), transparent 70%)",
          }}
        />

        <div className="relative flex h-20 shrink-0 items-center justify-center gap-2 border-b border-white/10 px-3">
          <img
            src="/YNS.png"
            alt="Yuray's Nails"
            className={
              collapsed ? "h-9 w-9 object-contain" : "h-10 w-10 object-contain"
            }
          />
          {!collapsed && (
            <div className="flex flex-col leading-tight">
              <span className="font-display text-lg font-semibold tracking-wide text-white">
                Yuray's Nails
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-nail-300">
                Studio
              </span>
            </div>
          )}
        </div>

        {/* flex-1 + min-h-0 es clave para que el Navbar no se desborde y genere scroll en la página */}
        <div className="relative min-h-0 flex-1">
          <Navbar onNavigate={() => isMobile && setCollapsed(true)} />
        </div>
      </Sider>

      {isMobile && !collapsed && (
        <div
          onClick={() => setCollapsed(true)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(20, 5, 12, 0.55)",
            backdropFilter: "blur(2px)",
            zIndex: 90,
          }}
        />
      )}

      <button
        onClick={() => setCollapsed(!collapsed)}
        style={{
          left: isMobile
            ? collapsed
              ? 12
              : SIDER_WIDTH - 16
            : collapsed
              ? SIDER_WIDTH_COLLAPSED
              : SIDER_WIDTH,
          top: 40,
          position: isMobile ? "fixed" : "absolute",
          transition: "left 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
          background: "#ffffff",
          borderColor: "var(--color-nail-200)",
          boxShadow: "0 8px 20px -6px rgba(61, 21, 40, 0.25)",
        }}
        className="z-110 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-nail-600 hover:border-nail-400 hover:text-nail-500"
      >
        {collapsed ? (
          <MenuUnfoldOutlined style={{ fontSize: 12 }} />
        ) : (
          <MenuFoldOutlined style={{ fontSize: 12 }} />
        )}
      </button>

      <Layout style={{ marginLeft: isMobile ? 0 : undefined }}>
        <Content className="bg-nail-50 p-3 sm:p-6 dark:bg-nail-950 dark:text-nail-100">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
