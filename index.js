//Bài 1: Tính điểm xét tuyển
const elemen = {
  form: document.getElementById("formXetTuyen"),
  diemChuan: document.getElementById("diemChuan"),
  diemToan: document.getElementById("diemToan"),
  diemLy: document.getElementById("diemLy"),
  diemHoa: document.getElementById("diemHoa"),
  khuVuc: document.getElementById("khuVuc"),
  doiTuong: document.getElementById("doiTuong"),
  btnTinhDiem: document.getElementById("btn"),
  eroDiemChuan: document.getElementById("erroDiemChuan"),
  eroDiemToan: document.getElementById("erroDiemToan"),
  eroDiemLy: document.getElementById("erroDiemLy"),
  eroDiemHoa: document.getElementById("erroDiemHoa"),
};
// làm cái opp khu vực và đối tượng
const DIEM_UU_TIEN_KHU_VUC = { A: 2, B: 1, C: 0.5 };
const DIEM_UU_TIEN_DOI_TUONG = { 1: 2.5, 2: 1.5, 3: 1 };
elemen.form.addEventListener(`submit`, (event) => {
  event.preventDefault();
  // lấy value
  const diemChuan1 = Number(elemen.diemChuan.value);
  const diemToan1 = Number(elemen.diemToan.value);
  const diemLy1 = Number(elemen.diemLy.value);
  const diemHoa1 = Number(elemen.diemHoa.value);
  const khuVuc1 = elemen.khuVuc.value;
  const doiTuong1 = elemen.doiTuong.value;
  // tính điểm ưu tiên
  const diemUuTienKhuVuc = DIEM_UU_TIEN_KHU_VUC[khuVuc1];
  const diemUuTienDoiTuong = DIEM_UU_TIEN_DOI_TUONG[doiTuong1];
  console.log(diemChuan1);
  console.log(diemToan1, diemLy1, diemHoa1);
  console.log(diemUuTienKhuVuc, diemUuTienDoiTuong);
  //Kiểm tra điều kiện có phải số hay không
  if (
    isNaN[diemChuan1] ||
    isNaN[diemToan1] ||
    isNaN[diemLy1] ||
    isNaN[diemHoa1]
  ) {
    alert(`bạn đã nhập sai, Mời bạn nhập lại`);
    return;
  }
  if (diemChuan1 < 0 || diemChuan1 > 30) {
    // alert(`điểm chuẩn phải nhập từ 0-30`);
    elemen.eroDiemChuan.innerText = `Bạn đã sai`;
    elemen.eroDiemChuan.classList.remove("hidden");
    return;
  }
  if (diemToan1 < 0 || diemToan1 > 10) {
    alert(`điểm chuẩn phải nhập từ 0-10`);
    return;
  }
  if (diemLy1 < 0 || diemLy1 > 10) {
    alert(`điểm chuẩn phải nhập từ 0-10`);
    return;
  }
  if (diemToan1 < 0 || diemLy1 > 10) {
    alert(`điểm chuẩn phải nhập từ 0-10`);
    return;
  }
  // tính tổng điểm trung bình
  const tongDiem =
    diemToan1 + diemLy1 + diemHoa1 + diemUuTienKhuVuc + diemUuTienDoiTuong;
  // điều kiện đậu hoặc rớt
  if (tongDiem >= diemChuan1) {
    alert(`bạn đã đậu, điểm của bạn là: ${tongDiem}`);
  } else {
    alert(`bạn đã rớt, điểm của bạn là: ${tongDiem}`);
  }
});

// bài 2: tính tiền điện
function tinhTien() {
  let ten = document.getElementById("ten").value;
  let kw = Number(document.getElementById("Kw").value);
  let tien = 0;
  if (kw <= 50) {
    tien = kw * 500;
  } else if (kw <= 100) {
    tien = 50 * 500 + (kw - 50) * 650;
  } else if (kw <= 200) {
    tien = 50 * 500 + 500 * 650 + (kw - 100) * 850;
  } else if (kw < 350) {
    tien = 50 * 500 + 50 * 650 + 100 * 850 + (kw - 200) * 1100;
  } else {
    tien = 50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (kw - 350) * 1300;
  }
  document.getElementById("ketQua").innerText =
    ten + " số tiền phải trả là: " + tien + "VND";
}
tinhTienDien("nguyễn thành đạt", 1000);
// // bài 3: tính thuế thu nhập cá nhân
function tinhTienThue() {
  let ten1 = document.getElementById("ten1").value;
  let tongThuNhapNam = Number(document.getElementById("thuNhap").value);
  let soNguoiPT = Number(document.getElementById("soNguoi").value);

  let thuNhapChiuThue = tongThuNhapNam - 4000000 - soNguoiPT * 1600000;
  let thue = 0;
  if (thuNhapChiuThue <= 60000000) {
    thue = thuNhapChiuThue * 0.05;
  } else if (thuNhapChiuThue <= 120000000) {
    thue = thuNhapChiuThue * 0.1;
  } else if (thuNhapChiuThue <= 210000000) {
    thue = thuNhapChiuThue * 0.15;
  } else if (thuNhapChiuThue <= 384000000) {
    thue = thuNhapChiuThue * 0.2;
  } else if (thuNhapChiuThue <= 624000000) {
    thue = thuNhapChiuThue * 0.25;
  } else if (thuNhapChiuThue <= 960000000) {
    thue = thuNhapChiuThue * 0.3;
  } else {
    thue = thuNhapChiuThue * 0.35;
  }
  document.getElementById("ketQua1").innerText =
    "họ và tên: " + ten1 + " thuế phải trả " + thue + "VNĐ";
}
//
// Bài 4: tính tiền cáp
// TIỀN CÁP NHÀ DÂN
const ND_PHI_HOA_DON = 4.5;
const ND_PHI_DICH_VU_CO_BAN = 20.5;
const ND_THUE_KENH_CAO_CAP = 7.5;
// TIỀN CÁP DOANH NGHIỆP
const DN_PHI_HOA_DON = 15;
const DN_PHI_DICH_VU_CO_BAN = 75;
const DN_PHI_DICH_VU_PHAT_SINH_THEM = 5;
const DN_THUE_KENH_CAO_CAP = 50;
//XỬ LÝ HIỆN ẨN SỐ KẾT NỐI
function xuLyHienAnSoKetNoi() {
  const loaiKH = document.getElementById("loaiKH").value;
  const divSoKetNoi = document.getElementById("divSoKetNoi");
  // điều kiện để số kết nối hiện
  if (loaiKH === "doanhNghiep") {
    divSoKetNoi.style.display = "block";
  } else {
    divSoKetNoi.style.display = "none";
  }
}
// LẤY DỮ LIỆU VALUE
function tinhTienCap() {
  const maKH = document.getElementById("maKH").value;
  const loaiKH = document.getElementById("loaiKH").value;
  const soKenhCaoCap = Number(document.getElementById("soKenhCaoCap").value);
  const soKetNoi = document.getElementById("soKetNoi");

  let tongTien = 0;
  // kiểm tra loại khách hàng
  if (loaiKH === "nhaDan") {
    tongTien =
      ND_PHI_HOA_DON +
      ND_PHI_DICH_VU_CO_BAN +
      soKenhCaoCap * ND_THUE_KENH_CAO_CAP;
  } else if (loaiKH === "doanhNghiep") {
    if (soKenhCaoCap <= 10) {
      tongTien =
        DN_PHI_HOA_DON +
        DN_PHI_DICH_VU_CO_BAN +
        soKenhCaoCap * DN_THUE_KENH_CAO_CAP;
    } else {
      tongTien =
        DN_PHI_HOA_DON +
        DN_PHI_DICH_VU_CO_BAN +
        soKenhCaoCap * DN_THUE_KENH_CAO_CAP +
        (soKenhCaoCap - 10) * DN_PHI_DICH_VU_PHAT_SINH_THEM;
    }
  } else {
    alert(`Vui lòng chọn loại khách hàng!`);
    return;
  }
  hienThiKetQua(maKH, tongTien);
}
// hiển thị kết quả
function hienThiKetQua(maKH, tongTien) {
  const ketQua = document.getElementById("kq");
  ketQua.innerText = `mã KH: ${maKH} - tiền cáp: ${tongTien} usdt`;
}
