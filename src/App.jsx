import { useState, useEffect } from "react";
import "./App.css";
import Button from "./button";
import List from "./List";

function App() {
  const [danhSachCongViec, setDanhSachCongViec] = useState(() => {
    const duLieuLuuTru = localStorage.getItem("danhSachCongViec");
    if (duLieuLuuTru) {
      return JSON.parse(duLieuLuuTru);
    } else {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("danhSachCongViec", JSON.stringify(danhSachCongViec));
  }, [danhSachCongViec]);

  const [congViec, setCongViec] = useState({
    id: null,
    ten: "",
    chiTiet: "",
    hoanThanh: false,
    uuTien: 1,
  });

  const themHoacCapNhatCongViec = () => {
    if (!congViec.ten.trim()) {
      return;
    }

    if (congViec.id === null) {
      const congViecMoi = {
        id: Date.now(),
        ten: congViec.ten,
        chiTiet: congViec.chiTiet,
        hoanThanh: false,
        uuTien: 1,
      };
      const danhSachCapNhat = danhSachCongViec.map((cv) => {
        const congViecCapNhat = { ...cv };
        congViecCapNhat.uuTien = congViecCapNhat.uuTien + 1;
        return congViecCapNhat;
      });

      setDanhSachCongViec([congViecMoi, ...danhSachCapNhat]);
    } else {
      const cvCu = danhSachCongViec.find((cv) => cv.id === congViec.id);
      const uuTienCu = cvCu.uuTien;
      const uuTienMoi = congViec.uuTien;

      const danhSachCapNhat = danhSachCongViec.map((cv) => {
        if (cv.id === congViec.id) {
          return {
            ...cv,
            ten: congViec.ten,
            chiTiet: congViec.chiTiet,
            uuTien: uuTienMoi,
          };
        }

        if (
          uuTienMoi < uuTienCu &&
          cv.uuTien >= uuTienMoi &&
          cv.uuTien < uuTienCu
        ) {
          return { ...cv, uuTien: cv.uuTien + 1 };
        }
        if (
          uuTienMoi > uuTienCu &&
          cv.uuTien <= uuTienMoi &&
          cv.uuTien > uuTienCu
        ) {
          return { ...cv, uuTien: cv.uuTien - 1 };
        }

        return cv;
      });

      setDanhSachCongViec(danhSachCapNhat);
    }
    setCongViec({ id: null, ten: "", chiTiet: "", hoanThanh: false, uuTien: "" });
  };

  const xoaCongViec = (id) => {
    const danhSachConLai = danhSachCongViec.filter((cv) => cv.id !== id);

    const danhSachCapNhat = danhSachConLai.map((cv, index) => {
      const congViecCapNhat = { ...cv };
      congViecCapNhat.uuTien = index + 1;
      return congViecCapNhat;
    });

    setDanhSachCongViec(danhSachCapNhat);
  };

  // Đổi trạng thái hoàn thành
  const thayDoiTrangThaiHoanThanh = (id) => {
    const danhSachCapNhat = danhSachCongViec.map((cv) => {
      if (cv.id === id) {
        const congViecCapNhat = { ...cv };
        congViecCapNhat.hoanThanh = !congViecCapNhat.hoanThanh;
        return congViecCapNhat;
      } else {
        return cv;
      }
    });

    setDanhSachCongViec(danhSachCapNhat);
  };

  // Chuẩn bị công việc để cập nhật
  const chuanBiCapNhatCongViec = (id) => {
    const congViecCanSua = danhSachCongViec.find((cv) => cv.id === id);
    if (congViecCanSua) {
      setCongViec({ ...congViecCanSua });
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">DANH SÁCH CÔNG VIỆC</h1>

      <div className="card w-full max-w-md mx-auto mb-4 space-y-4">
        <input
          type="text"
          value={congViec.uuTien}
          placeholder="Nhập độ uu tiên"
          onChange={(e) => setCongViec({ ...congViec, uuTien: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          value={congViec.ten}
          placeholder="Nhập tên công việc"
          onChange={(e) => setCongViec({ ...congViec, ten: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          value={congViec.chiTiet}
          placeholder="Nhập chi tiết công việc"
          onChange={(e) =>
            setCongViec({ ...congViec, chiTiet: e.target.value })
          }
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <Button
          text={congViec.id !== null ? "Cập nhật" : "Thêm"}
          onClick={themHoacCapNhatCongViec}
        />
      </div>

      <h3 className="text-xl mb-4">Danh sách công việc</h3>
      <List
        items={danhSachCongViec}
        toggleTodo={thayDoiTrangThaiHoanThanh}
        delTodo={xoaCongViec}
        updTodo={chuanBiCapNhatCongViec}
      />
    </div>
  );
}

export default App;
