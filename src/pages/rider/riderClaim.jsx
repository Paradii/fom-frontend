import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "antd";
import { FormInput } from "@/components";
import useNotify from "@/hooks/useNotify";
import CustomerLayout from "@/layouts/CustomerLayout";
import { fetchSaveDelivery, mockShop } from "@/services/data";

import { onlyDigits } from "@/utils/format";
import { riderClaimSchema } from "./riderClaimSchema";

const LABEL_CLASS = "text-[13px] font-medium text-ink-2";

const RiderClaim = ({ batch, token, onClaimed }) => {
  const notify = useNotify();
  const [isSaving, setIsSaving] = useState(false);

  const { control, handleSubmit } = useForm({
    defaultValues: {
      name: "",
      phone: "",
    },
    resolver: yupResolver(riderClaimSchema),
  });

  const onSubmit = async (formValue) => {
    setIsSaving(true);
    const resp = await fetchSaveDelivery({
      actionType: "claim",
      token: token,
      name: formValue.name.trim(),
      phone: onlyDigits(formValue.phone),
    });
    setIsSaving(false);
    if (resp.success) {
      onClaimed();
    } else {
      notify.error(resp.message);
    }
  };

  const footer = (
    <Button
      type="primary"
      block
      className="c-main"
      loading={isSaving}
      onClick={handleSubmit(onSubmit)}
    >
      เริ่มส่งรอบนี้
    </Button>
  );

  return (
    <CustomerLayout footer={footer}>
      <header className="flex flex-col border-0 border-b border-solid border-line bg-white p-4">
        <h1 className="font-head text-xl font-bold">
          รอบส่ง {batch.batchCode}
        </h1>
        <span className="text-[13px] text-ink-2">
          {mockShop.shopName}
        </span>
      </header>
      <main className="flex flex-col gap-4 px-4 pb-6 pt-5">
        <div className="flex flex-col gap-1">
          <span className="text-base font-semibold">ข้อมูลคนส่ง</span>
          <span className="text-sm text-ink-2">
            รอบนี้มี {batch.orderIds.length} ออเดอร์
            ร้านจะใช้ชื่อและเบอร์นี้ติดต่อคุณระหว่างส่ง
          </span>
        </div>
        <FormInput
          control={control}
          name="name"
          label="ชื่อคนส่ง"
          labelClassName={LABEL_CLASS}
          placeholder="สมชาย ใจดี"
          maxLength={100}
          className="h-11 border-[1px] text-[15px]"
        />
        <FormInput
          control={control}
          name="phone"
          label="เบอร์โทร"
          labelClassName={LABEL_CLASS}
          placeholder="089-111-2233"
          inputMode="numeric"
          maxLength={12}
          className="h-11 border-[1px] text-[15px]"
        />
      </main>
    </CustomerLayout>
  );
};

export default RiderClaim;
