import { QRCodeComponent } from "../components/QRCodeComponent";

export const MainContent = () => {
  return (
    <main className="flex-1 p-6 overflow-y-auto">
      <QRCodeComponent linkToOpen="https://www.instagram.com/cafe.windowpane/" />
    </main>
  );
};
