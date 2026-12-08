import * as yup from "yup";

export const riderClaimSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("กรุณาระบุชื่อคนส่ง")
    .max(100, "ชื่อยาวได้ไม่เกิน 100 ตัวอักษร"),
  phone: yup
    .string()
    .required("กรุณาระบุเบอร์โทร")
    .test("phone", "ใส่เบอร์มือถือ 10 หลัก ขึ้นต้นด้วย 0", (value) => {
      return /^0\d{9}$/.test(String(value || "").replace(/\D/g, ""));
    }),
});
