import { useState, useRef, type ChangeEvent } from "react";
import { validateShipmentAddress } from "./shipmentValidation";
import type { ShipmentAddressProps } from "../../shipmentTypes";

const ShipmentAddress = ({
  nextStep,
  pickUpAddress,
  setPickUpAddress,
  deliveryAddress,
  setDeliveryAddress,
}: ShipmentAddressProps) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fieldRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const handlePickUpAddressChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const sanitizedValue =
      name === "phone" || name === "pinCode" ? value.replace(/\D/g, "") : value;
    setPickUpAddress({ ...pickUpAddress, [name]: sanitizedValue });
    const errorKeyMap: Record<string, string> = {
      name: "pickUpName",
      email: "pickUpEmail",
      phone: "pickUpPhone",
      fullAddress: "pickUpFullAddress",
      city: "pickUpCity",
      pinCode: "pickUpPinCode",
    };
    setErrors((prev) => ({ ...prev, [errorKeyMap[name]]: "" }));
  };

  const handleDeliveryAddressChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const sanitizedValue =
      name === "phone" || name === "pinCode" ? value.replace(/\D/g, "") : value;
    setDeliveryAddress({ ...deliveryAddress, [name]: sanitizedValue });
    const errorKeyMap: Record<string, string> = {
      name: "deliveryName",
      email: "deliveryEmail",
      phone: "deliveryPhone",
      fullAddress: "deliveryFullAddress",
      city: "deliveryCity",
      pinCode: "deliveryPinCode",
    };
    setErrors((prev) => ({ ...prev, [errorKeyMap[name]]: "" }));
  };

  const swapHandleClick = () => {
    setPickUpAddress(deliveryAddress);
    setDeliveryAddress(pickUpAddress);
  };

  // const handleNext = () => {
  //   const validationErrors = validateShipmentAddress(
  //     pickUpAddress,
  //     deliveryAddress,
  //   );

  //   if (Object.keys(validationErrors).length > 0) {
  //     setErrors(validationErrors);

  //     const errorPriority = [
  //       "pickUpName",
  //       "pickUpPhone",
  //       "pickUpEmail",
  //       "pickUpFullAddress",
  //       "pickUpCity",
  //       "pickUpPinCode",
  //       "deliveryName",
  //       "deliveryPhone",
  //       "deliveryEmail",
  //       "deliveryFullAddress",
  //       "deliveryCity",
  //       "deliveryPinCode",
  //     ];

  //     const firstErrorKey = errorPriority.find((key) => validationErrors[key]);

  //     if (firstErrorKey && fieldRefs.current[firstErrorKey]) {
  //       const el = fieldRefs.current[firstErrorKey];

  //       const rect = el!.getBoundingClientRect();
  //       const scrollTop = window.scrollY || document.documentElement.scrollTop;
  //       const targetY = rect.top + scrollTop - 120;

  //       window.scrollTo({
  //         top: targetY,
  //         behavior: "smooth",
  //       });

  //       setTimeout(() => {
  //         el!.focus();
  //       }, 400);
  //     }
  //     return;
  //   }

  //   setErrors({});
  //   nextStep();
  // };
  const handleNext = () => {
    const validationErrors = validateShipmentAddress(
      pickUpAddress,
      deliveryAddress,
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);

      const errorPriority = [
        "pickUpName",
        "pickUpPhone",
        "pickUpEmail",
        "pickUpFullAddress",
        "pickUpCity",
        "pickUpPinCode",
        "deliveryName",
        "deliveryPhone",
        "deliveryEmail",
        "deliveryFullAddress",
        "deliveryCity",
        "deliveryPinCode",
      ];

      const firstErrorKey = errorPriority.find((key) => validationErrors[key]);

      if (firstErrorKey && fieldRefs.current[firstErrorKey]) {
        const el = fieldRefs.current[firstErrorKey]!;
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.focus();
      }

      return;
    }

    setErrors({});
    nextStep();
  };

  const inputClass = (errorKey: string) =>
    `border rounded-lg h-10 px-3 text-[14px] outline-none transition-colors
    ${
      errors[errorKey]
        ? "border-red-400 focus:border-red-500 bg-red-50"
        : "border-slate-300 focus:border-blue-500"
    }`;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 mt-4 shadow-sm">
      <form>
        <p className="text-[18px] font-semibold text-slate-800 flex items-center gap-2">
          <i className="fa-solid fa-location-dot text-blue-500"></i>
          Pickup address
        </p>

        <div className="grid lg:grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-slate-700">
              Sender Name
              <i className="fa-solid fa-asterisk ml-1 text-red-700 text-[10px] font-semibold"></i>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current["pickUpName"] = el;
              }}
              type="text"
              placeholder="Your Name"
              value={pickUpAddress.name}
              name="name"
              onChange={handlePickUpAddressChange}
              className={inputClass("pickUpName")}
            />
            {errors.pickUpName && (
              <p className="text-red-500 text-xs">{errors.pickUpName}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-slate-700">
              Sender Email
              <i className="fa-solid fa-asterisk ml-1 text-red-700 text-[10px] font-semibold"></i>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current["pickUpEmail"] = el;
              }}
              type="email"
              placeholder="Your email"
              value={pickUpAddress.email}
              name="email"
              onChange={handlePickUpAddressChange}
              className={inputClass("pickUpEmail")}
            />
            {errors.pickUpEmail && (
              <p className="text-red-500 text-xs">{errors.pickUpEmail}</p>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-slate-700">
              Sender Phone
              <i className="fa-solid fa-asterisk ml-1 text-red-700 text-[10px] font-semibold"></i>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current["pickUpPhone"] = el;
              }}
              type="tel"
              inputMode="numeric"
              pattern="[0-9]{10}"
              placeholder="Your Phone No"
              value={pickUpAddress.phone}
              name="phone"
              maxLength={10}
              onChange={handlePickUpAddressChange}
              className={inputClass("pickUpPhone")}
            />
            {errors.pickUpPhone && (
              <p className="text-red-500 text-xs">{errors.pickUpPhone}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-slate-700">
              Full address
              <i className="fa-solid fa-asterisk ml-1 text-red-700 text-[10px] font-semibold"></i>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current["pickUpFullAddress"] = el;
              }}
              type="text"
              placeholder="No.12, xyz road, City - xxxxpin"
              value={pickUpAddress.fullAddress}
              name="fullAddress"
              onChange={handlePickUpAddressChange}
              className={inputClass("pickUpFullAddress")}
            />
            {errors.pickUpFullAddress && (
              <p className="text-red-500 text-xs">{errors.pickUpFullAddress}</p>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-slate-700">
              City
              <i className="fa-solid fa-asterisk ml-1 text-red-700 text-[10px] font-semibold"></i>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current["pickUpCity"] = el;
              }}
              type="text"
              placeholder="City"
              value={pickUpAddress.city}
              name="city"
              onChange={handlePickUpAddressChange}
              className={inputClass("pickUpCity")}
            />
            {errors.pickUpCity && (
              <p className="text-red-500 text-xs">{errors.pickUpCity}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-slate-700">
              Pin code
              <i className="fa-solid fa-asterisk ml-1 text-red-700 text-[10px] font-semibold"></i>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current["pickUpPinCode"] = el;
              }}
              type="text"
              placeholder="Pin code"
              value={pickUpAddress.pinCode}
              name="pinCode"
              maxLength={6}
              onChange={handlePickUpAddressChange}
              className={inputClass("pickUpPinCode")}
            />
            {errors.pickUpPinCode && (
              <p className="text-red-500 text-xs">{errors.pickUpPinCode}</p>
            )}
          </div>
        </div>

        <div className="w-full flex justify-center mt-6">
          <button
            type="button"
            onClick={swapHandleClick}
            className="bg-blue-500 hover:bg-blue-600 text-white text-[13px] font-medium py-2 px-4 rounded-lg transition-all"
          >
            Swap pickup and delivery
          </button>
        </div>

        <p className="text-[18px] font-semibold text-slate-800 flex items-center gap-2 mt-8">
          <i className="fa-regular fa-map text-blue-500"></i>
          Delivery address
        </p>

        <div className="grid lg:grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-slate-700">
              Receiver Name
              <i className="fa-solid fa-asterisk ml-1 text-red-700 text-[10px] font-semibold"></i>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current["deliveryName"] = el;
              }}
              type="text"
              placeholder="Receiver Name"
              value={deliveryAddress.name}
              name="name"
              onChange={handleDeliveryAddressChange}
              className={inputClass("deliveryName")}
            />
            {errors.deliveryName && (
              <p className="text-red-500 text-xs">{errors.deliveryName}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-slate-700">
              Receiver Email
              <i className="fa-solid fa-asterisk ml-1 text-red-700 text-[10px] font-semibold"></i>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current["deliveryEmail"] = el;
              }}
              type="email"
              placeholder="Receiver email"
              value={deliveryAddress.email}
              name="email"
              onChange={handleDeliveryAddressChange}
              className={inputClass("deliveryEmail")}
            />
            {errors.deliveryEmail && (
              <p className="text-red-500 text-xs">{errors.deliveryEmail}</p>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-slate-700">
              Receiver Phone
              <i className="fa-solid fa-asterisk ml-1 text-red-700 text-[10px] font-semibold"></i>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current["deliveryPhone"] = el;
              }}
              type="tel"
              inputMode="numeric"
              pattern="[0-9]{10}"
              placeholder="Receiver Phone No"
              value={deliveryAddress.phone}
              name="phone"
              maxLength={10}
              onChange={handleDeliveryAddressChange}
              className={inputClass("deliveryPhone")}
            />
            {errors.deliveryPhone && (
              <p className="text-red-500 text-xs">{errors.deliveryPhone}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-slate-700">
              Full address
              <i className="fa-solid fa-asterisk ml-1 text-red-700 text-[10px] font-semibold"></i>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current["deliveryFullAddress"] = el;
              }}
              type="text"
              placeholder="No.12, xyz road, City - xxxxpin"
              value={deliveryAddress.fullAddress}
              name="fullAddress"
              onChange={handleDeliveryAddressChange}
              className={inputClass("deliveryFullAddress")}
            />
            {errors.deliveryFullAddress && (
              <p className="text-red-500 text-xs">
                {errors.deliveryFullAddress}
              </p>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-slate-700">
              City
              <i className="fa-solid fa-asterisk ml-1 text-red-700 text-[10px] font-semibold"></i>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current["deliveryCity"] = el;
              }}
              type="text"
              placeholder="City"
              value={deliveryAddress.city}
              name="city"
              onChange={handleDeliveryAddressChange}
              className={inputClass("deliveryCity")}
            />
            {errors.deliveryCity && (
              <p className="text-red-500 text-xs">{errors.deliveryCity}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium text-slate-700">
              Pin code
              <i className="fa-solid fa-asterisk ml-1 text-red-700 text-[10px] font-semibold"></i>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current["deliveryPinCode"] = el;
              }}
              type="text"
              placeholder="Pin code"
              value={deliveryAddress.pinCode}
              name="pinCode"
              maxLength={6}
              onChange={handleDeliveryAddressChange}
              className={inputClass("deliveryPinCode")}
            />
            {errors.deliveryPinCode && (
              <p className="text-red-500 text-xs">{errors.deliveryPinCode}</p>
            )}
          </div>
        </div>

        <div className="w-full flex justify-end mt-8">
          <button
            type="button"
            onClick={handleNext}
            className="bg-blue-500 hover:bg-blue-600 text-white text-[13px] py-2 px-4 rounded-lg transition-all"
          >
            Next
            <i className="fa-solid fa-angle-right ml-2"></i>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ShipmentAddress;
