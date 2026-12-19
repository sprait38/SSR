// src/components/Layout/Layout.tsx
import { Layout, Menu } from "antd";
import { Content, Footer, Header } from "antd/es/layout/layout";
import { FC, ReactNode } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import "./index.css";

type Props = {
  children?: ReactNode;
};

const items = [
  { key: "/", label: <Link href="/">Home</Link> },
  { key: "/posts", label: <Link href="/posts">Posts</Link> },
  { key: "/albums", label: <Link href="/albums">Albums</Link> },
  { key: "/todos", label: <Link href="/todos">Todos</Link> },
];

const CustomLayout: FC<Props> = async ({ children }) => {
  // Получаем текущий путь из заголовков на сервере
  const headersList = await headers();
  const pathname = headersList.get("x-next-pathname") || "/";
  
  const selectedKey = items.find(item => item.key === pathname)?.key || "/";

  return (
    <Layout className="layout">
      <Header className="header">
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[selectedKey]}
          items={items}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>
      <Content className="content">
        {children}
      </Content>
      <Footer className="footer">Footer</Footer>
    </Layout>
  );
};

export default CustomLayout;