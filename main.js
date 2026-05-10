

// --------------------------------------Tính tiền điện
const btnTinhTien = document.getElementById("btnTinhTien");
btnTinhTien.onclick = function () {
    const ten = document.getElementById("ten").value;
    const kw = document.getElementById("kw").value * 1;
    let total = 0;
    if (kw <= 50) {
        total = kw * 500;
    } else if (kw > 50 && kw <= 100) {
        total = (50 * 500) + ((kw - 50) * 650);
    } else if (kw > 100 && kw <= 150) {
        total = (50 * 500) + ((100 - 50) * 650) + ((kw - 100) * 850);
    } else if (kw > 150 && kw <= 200) {
        total = (50 * 500) + ((100 - 50) * 650) + ((150 - 100) * 850) + ((kw - 150) * 1100);
    } else if (kw > 200) {
        total = (50 * 500) + ((100 - 50) * 650) + ((150 - 100) * 850) + ((200 - 150) * 1100) + ((kw - 200) * 1300);
    }
    let rs = `
        <p> Tên: ${ten}</p>
        <p> Tổng tiền là: ${total}</p>
    `
    let showInfor_5 = document.getElementById("showInfor_5");
    showInfor_5.innerHTML = rs;
}


// --------------------------------------Tính thu nhập cá nhân
const btnTinhThue = document.getElementById("btnTinhThue");
btnTinhThue.onclick = function () {
    const ten_2 = document.getElementById("ten_2").value;
    const tongThuNhapNam = document.getElementById("tongThuNhapNam").value * 1;
    const soNguoiPT = document.getElementById("kw").value * 1;
    total_1 = 0;
    if (tongThuNhapNam <= 60) {
        total_1 = (tongThuNhapNam * 5 / 100) - (soNguoiPT * 1.6);

    } else if (60 < tongThuNhapNam && tongThuNhapNam <= 120) {
        total_1 = (tongThuNhapNam * 10 / 100) - (soNguoiPT * 1.6);

    } else if (120 < tongThuNhapNam && tongThuNhapNam <= 210) {
        total_1 = (tongThuNhapNam * 15 / 100) - (soNguoiPT * 1.6);

    } else if (210 < tongThuNhapNam && tongThuNhapNam <= 384) {
        total_1 = (tongThuNhapNam * 20 / 100) - (soNguoiPT * 1.6);

    } else if (384 < tongThuNhapNam && tongThuNhapNam <= 642) {
        total_1 = (tongThuNhapNam * 25 / 100) - (soNguoiPT * 1.6);

    } else if (642 < tongThuNhapNam && tongThuNhapNam <= 960) {
        total_1 = (tongThuNhapNam * 30 / 100) - (soNguoiPT * 1.6);

    } else if (tongThuNhapNam > 960) {
        total_1 = (tongThuNhapNam * 35 / 100) - (soNguoiPT * 1.6);

    }
    let rs = `
        <p> Tên: ${ten_2}<p>
        <p> Tiền thuế phải trả: ${total_1}<p>
    `
    let showInfor_6 = document.getElementById("showInfor_6");
    showInfor_6.innerHTML = rs;
}


//----------------------------- quản lí tuyển sinh
const btnTinhDiem = document.getElementById("btnTinhDiem");
btnTinhDiem.onclick = function () {
    const te_sc = document.getElementById("te_sc").value * 1;
    const sc_1 = document.getElementById("sc_1").value * 1;
    const sc_2 = document.getElementById("sc_2").value * 1;
    const sc_3 = document.getElementById("sc_3").value * 1;
    const loca = document.getElementById("loca").value;
    const prior = document.getElementById("prior").value * 1;

    let diemTong = sc_1 + sc_2 + sc_3;
    let rs = "";
    if (sc_1 > 0 && sc_2 > 0 && sc_3 > 0 && diemTong >= te_sc) {
        switch (loca) {
            case "A":
                diemTong += 2;
                break;
            case "B":
                diemTong += 1;
                break;
            case "C":
                diemTong += 0.5;
            default:
                break;
        }
        switch (prior) {
            case 1:
                diemTong += 2.5;
                break;
            case 2:
                diemTong += 1.5;
                break;
            case 3:
                diemTong += 1;
                break;
            default:
                break;
        }
        rs = `
        <p> Đạt<p/>
        <p> Điểm tổng: ${diemTong}</p>
    `
    } else {
        rs = `
        <p> ko đủ điều kiện: ${diemTong} thấp hơn điểm chuẩn: ${te_sc}</p>
    `
    }

    let showInfor_7 = document.getElementById("showInfor_7");
    showInfor_7.innerHTML = rs;

}