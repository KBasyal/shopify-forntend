import {
  Frame,
  Navigation,
  Page,
  Layout,
  LegacyCard,
  Text,
} from "@shopify/polaris";
import {
  HomeIcon,
  SendIcon,
  MobileIcon,
  EmailIcon,
  ImageIcon,
  PageIcon,
  FormsIcon,
  FolderIcon,
} from "@shopify/polaris-icons";

export default function Dashboard() {
  return (
    <Frame
      navigation={
        <Navigation location="/">
          <Navigation.Section
            items={[
              { label: "Dashboard", icon: HomeIcon, url: "/" },
              { label: "Campaigns", icon: SendIcon, url: "/campaigns" },
              { label: "Push Notifications", icon: MobileIcon, url: "/push" },
              { label: "Email Templates", icon: EmailIcon, url: "/email-templates" },
            ]}
          />
          <Navigation.Section
            items={[
              { label: "Image Library", icon: ImageIcon, url: "/images" },
              { label: "Hosted Pages", icon: PageIcon, url: "/pages" },
              { label: "Default Email Forms", icon: FormsIcon, url: "/email-forms" },
              { label: "Folders", icon: FolderIcon, url: "/folders" },
            ]}
          />
        </Navigation>
      }
    >
      <Page fullWidth>
        <Layout>
          <Layout.Section>
            <LegacyCard sectioned>
              <Text variant="headingLg">Welcome to your dashboard</Text>
              <p>Here’s where your main content will go.</p>
            </LegacyCard>
          </Layout.Section>
        </Layout>
      </Page>
    </Frame>
  );
}
