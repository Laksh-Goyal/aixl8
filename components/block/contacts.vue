<script setup>
import { ref } from "vue";

const formData = ref({
  radio: "PARTNERSHIP",
  name: "",
  phone: "", // ⬅️ добавить
  email: "",
  message: "",
});

const onSubmit = async () => {
  const payload = {
    category: formData.value.radio,
    name: formData.value.name,
    email: formData.value.email,
    phone: formData.value.phone, // ⬅️ добавить
    message: formData.value.message,
  };

  console.log("Sending data:", payload);

  try {
    await $fetch("/api/sendToTelegram", {
      method: "POST",
      body: payload,
    });

    // Очистка формы (опционально)
    alert("Thanks! Your message has been sent");
    formData.value = {
      radio: "PARTNERSHIP",
      name: "",
      email: "",
      message: "",
      phone: "",
    };
  } catch (error) {
    console.error("Error:", error);
  }
};
</script>

<template>
  <section class="overflow-hidden" id="form">
    <div class="plr sm:h-[800px] relative mb-32">
      <h2 class="medt text-white mt-20 sm:text-center sm:mt-32">CONTACT US</h2>
      <div
        class="flex items-center flex-col sm:flex-row h-full sm:justify-between"
      >
        <div class="sm:flex-[0_0_50%]">
          <img
            class="sm:w-[70%] w-[130%] sm:max-w-full max-w-[130%] sm:absolute top-[10%] -left-[20%]"
            src="@/assets/img/08.webp"
            alt=""
          />
        </div>
        <div class="sm:flex-[0_0_30%] -mt-20">
          <p class="sub text-white max-w-[400px] mt-5 mb-5">
            Contact us to learn more about the partnership and investment
            opportunities.
          </p>
          <form @submit.prevent="onSubmit">
            <RadioGroup
              class="flex mb-10 mt-5 sm:justify-between"
              v-model="formData.radio"
            >
              <div class="flex items-center space-x-2">
                <RadioGroupItem id="option-one" value="PARTNERSHIP" />
                <Label class="text-white" for="option-one">PARTNERSHIP</Label>
              </div>
              <div class="flex items-center space-x-2 ml-[15px] sm:ml-0">
                <RadioGroupItem id="option-two" value="INVESTMENT" />
                <Label class="text-white" for="option-two">INVESTMENT</Label>
              </div>
            </RadioGroup>
            <label class="block" for="">
              <Input
                required
                v-model="formData.name"
                type="text"
                placeholder="Name"
                class="rounded-3xl bg-[#9B9FAD] border-0 py-6"
              />
            </label>

            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                required
                v-model="formData.phone"
                type="tel"
                placeholder="Phone"
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6"
              />
            </label>
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                required
                v-model="formData.email"
                type="email"
                placeholder="Email"
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6"
              />
            </label>
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                v-model="formData.message"
                type="textarea"
                placeholder="Message"
                class="rounded-[18px] bg-[#9B9FAD] border-0 mt-4 pt-5 pb-[100px]"
              />
            </label>
            <Button
              type="submit"
              class="w-full mt-5 bg-[#fff] py-6 text-black rounded-[30px] font-bold hover:bg-[#dcdcdc] transition-[0.5s]"
              >Contact Us</Button
            >
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
