import {
  AppShell,
  Group,
  Burger,
  Button,
  Avatar,
  useMantineColorScheme,
  Switch,
  ActionIcon,
  Modal,
  PasswordInput,
  TextInput,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useDisclosure } from "@mantine/hooks";
import { Moon, Sun, User } from "phosphor-react";
import { FormEvent, useState } from "react";
import {
  matchPath,
  Outlet,
  useLocation,
  useMatches,
  useNavigate,
} from "react-router-dom";
import { login } from "@/api/user";
import { getApiErrorMessage } from "@/utils/service";
import useUserStore from "@/store/user";
import navConfig from "@/config/nav-config";

const Layout = () => {
  const navigator = useNavigate();
  const location = useLocation();
  const matches = useMatches();
  const [opened, { toggle, close: closeNavbar }] = useDisclosure();
  const [loginOpened, { open: openLogin, close: closeLogin }] =
    useDisclosure(false);
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const setUser = useUserStore((state) => state.setUser);
  const user = useUserStore((state) => state.user);

  const isPermission = matches.every((match) => {
    const handle = match.handle as { requiredRole?: string } | undefined;
    return handle?.requiredRole ? handle.requiredRole === user?.roleCode : true;
  });

  const handleOpenLogin = () => {
    closeNavbar();
    openLogin();
  };

  const renderAccountControl = () => {
    if (user) {
      return (
        <Avatar
          src={user.avatar || null}
          name={user.nickName}
          alt={user.nickName}
          aria-label={user.nickName}
          variant="filled"
        />
      );
    }

    return (
      <ActionIcon
        variant="filled"
        radius="lg"
        aria-label="打开登录弹窗"
        onClick={handleOpenLogin}
      >
        <User size={20} />
      </ActionIcon>
    );
  };

  const handleLoginSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    setIsLoggingIn(true);
    try {
      const res = await login(email, password);
      localStorage.setItem("customer_token", `Bearer ${res.data.access_token}`);
      setUser(res.data.user);
      notifications.show({
        color: "green",
        title: "登录成功",
        message: "已成功登录。",
      });
      form.reset();
      closeLogin();
    } catch (error) {
      notifications.show({
        color: "red",
        title: "登录失败",
        message: getApiErrorMessage(error, "登录失败，请检查后重试"),
      });
    } finally {
      setIsLoggingIn(false);
    }
  };

  const isActive = (href: string) =>
    matchPath({ path: href, end: href === "/" }, location.pathname) !== null;

  const TabList = navConfig.map((item) => {
    if (
      item.handle?.requiredRole &&
      item.handle.requiredRole !== user?.roleCode
    ) {
      return;
    }
    return (
      <Button
        key={item.path || "/"}
        onClick={() => {
          navigator(item.path || "/");
        }}
        className={`${isActive(item.path || "/") ? "text-[var(--mantine-color-body)]" : "bg-transparent text-[var(--mantine-color-text)]"} hover:text-[var(--mantine-color-body)] p-2 rounded-xl`}
      >
        {item.handle.title}
      </Button>
    );
  });

  return (
    <>
      <div>
        <AppShell
          withBorder={false}
          header={{ height: 60 }}
          footer={{ height: 60 }}
          navbar={{
            width: 300,
            breakpoint: "xs",
            collapsed: { desktop: true, mobile: !opened },
          }}
          classNames={{
            root: "px-5 lg:px-28",
            header: "px-5 lg:px-28",
          }}
        >
          <AppShell.Header>
            <Group h="100%" justify="space-between">
              <div className="cursor-default" onClick={() => navigator("/")}>
                Lynn的网站
              </div>
              <Group visibleFrom="xs" gap={14}>
                {TabList}
                {renderAccountControl()}
                <Switch
                  size="md"
                  onLabel={<Sun size={16} />}
                  offLabel={<Moon size={16} />}
                  checked={colorScheme === "light"}
                  onClick={() => {
                    colorScheme === "light"
                      ? setColorScheme("dark")
                      : setColorScheme("light");
                  }}
                />
              </Group>

              <Burger
                opened={opened}
                onClick={toggle}
                hiddenFrom="xs"
                size="xs"
              />
            </Group>
          </AppShell.Header>

          <AppShell.Navbar>
            <div className="h-full flex flex-col items-center justify-center gap-5">
              {TabList}
              {renderAccountControl()}
              <Switch
                size="md"
                onLabel={<Sun size={16} />}
                offLabel={<Moon size={16} />}
                checked={colorScheme === "light"}
                onClick={() => {
                  colorScheme === "light"
                    ? setColorScheme("dark")
                    : setColorScheme("light");
                }}
              />
            </div>
          </AppShell.Navbar>

          <AppShell.Main>
            {!isPermission ? (
              <div className="min-h-full flex flex-col items-center justify-center gap-4">
                <h1>403</h1>
                <p>You do not have permission to view this page.</p>
                <Button onClick={() => navigator("/")}>Go to home</Button>
              </div>
            ) : (
              <Outlet />
            )}
          </AppShell.Main>
          <AppShell.Footer className="py-4 text-center bottom-0">
            This is footer
          </AppShell.Footer>
        </AppShell>
        <Modal
          radius="lg"
          opened={loginOpened}
          onClose={closeLogin}
          title="登录"
          centered
        >
          <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
            <TextInput
              label="邮箱"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
            <PasswordInput label="密码" name="password" required />
            <Group justify="flex-end">
              <Button variant="default" type="button" onClick={closeLogin}>
                取消
              </Button>
              <Button type="submit" loading={isLoggingIn}>
                登录
              </Button>
            </Group>
          </form>
        </Modal>
      </div>
      {/* <div className="lg:px-28 flex gap-5 md:gap-8"></div> */}
    </>
  );
};

export default Layout;
