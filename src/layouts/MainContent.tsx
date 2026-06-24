import { Route, Routes } from "react-router-dom";
import { QRCodeComponent } from "../components/QRCodeComponent";
import { ItemListView } from "../features/items/itemList/ItemListView";
import { DashboardView } from "../features/dashboard/DashboardView";

export const MainContent = () => {
  return (
    <Routes>
      <Route path="/">
        <Route index path="dashboard" element={<DashboardView />} />

        <Route path="item-list" element={<ItemListView />} />
        <Route
          path="qr-scanner"
          element={
            <QRCodeComponent linkToOpen="https://www.instagram.com/cafe.windowpane/" />
          }
        />
      </Route>
    </Routes>
  );
};
