import { QRCode } from "react-qr-code";

export const QRCodeComponent = ({ linkToOpen }: { linkToOpen: string }) => {
  return (
    <div className={"w-60 border-2 border-gray-300 p-4 mt-4"}>
      <QRCode
        size={256}
        style={{ height: "auto", width: "100%" }}
        value={linkToOpen}
        viewBox={`0 0 256 256`}
      />
      <div className={"text-center mt-2 text-sm text-gray-600"}>Scan here</div>
    </div>
  );
};
