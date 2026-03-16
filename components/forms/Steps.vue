<script lang="ts" setup>
import { ref, computed } from "vue";

import {
  loginSchema,
  passwordSchema,
  emailSchema,
  phoneSchema,
} from "@/utils/validationSchemas";
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import * as z from "zod";
import { useAuthForm } from "@/composables/useAuthForm";

const { addActiveClass, removeActiveClass } = useAuthForm();
const phoneNumber = ref(null);
const otpCode = Math.floor(100000 + Math.random() * 900000);

const step1Schema = toTypedSchema(
  z.object({
    firstName: loginSchema,
    lastName: loginSchema,
    email: emailSchema,
    phone: loginSchema,
  })
);

const step2Schema = toTypedSchema(
  z.object({
    occupation: loginSchema,
    organization: loginSchema,
    financialBackground: loginSchema,
    linkedin: z.string().optional(),
  })
);

const step3Schema = toTypedSchema(
  z.object({
    reason: loginSchema,
    source: loginSchema, // ✅ добавить обязательно!
    radio: z.string(),
  })
);

const step4Schema = toTypedSchema(
  z.object({
    professionalReference: loginSchema,
    additionalInfo: loginSchema,
  })
);

const currentStep = ref(1);
const allValues = ref({}); // объект для хранения всех значений

const validationSchema = computed(() => {
  return currentStep.value === 1
    ? step1Schema
    : currentStep.value === 2
    ? step2Schema
    : currentStep.value === 3
    ? step3Schema
    : step4Schema;
});
const { handleSubmit, values } = useForm({
  validationSchema,
});

const nextStep = handleSubmit((stepValues) => {
  // Обновляем allValues после каждого шага

  allValues.value = { ...allValues.value, ...stepValues };
  currentStep.value += 1;
});

const prevStep = () => {
  if (currentStep.value > 1) currentStep.value -= 1;
};

const onSubmit = handleSubmit(async (stepValues) => {
  allValues.value = { ...allValues.value, ...stepValues };

  try {
    const response = await $fetch("/api/sendClubApplication", {
      method: "POST",
      body: allValues.value,
    });

    if (response.ok) {
      console.log("Данные успешно отправлены");
      alert("Thanks! We have received your application.");
      allValues.value = {};
      currentStep.value = 1;
    } else {
      console.error("Ошибка при отправке данных:", response.statusText);
    }
  } catch (error) {
    console.error("Ошибка сети:", error);
  }
});
</script>

<template>
  <div class="mt-16">
    <div v-if="currentStep === 1" class="h-auto">
      <div class="sm:text-[18px] text-[16px] text-white mx-5 font-medium mb-5">
        Personal Information
      </div>
      <form @submit.prevent="nextStep">
        <FormField
          :validate-on-blur="!isFieldDirty"
          v-slot="{ componentField }"
          name="firstName"
        >
          <FormItem
            class="sm:flex-[0_0_50%] flex-[0_0_100%] px-4"
            v-auto-animate
          >
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                required
                type="text"
                placeholder="First Name"
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6"
                v-bind="componentField"
              />
            </label>

            <FormMessage class="-bottom-[20px] text-[12px] font-normal" />
          </FormItem>
        </FormField>
        <FormField
          :validate-on-blur="!isFieldDirty"
          v-slot="{ componentField }"
          name="lastName"
        >
          <FormItem
            class="sm:flex-[0_0_50%] flex-[0_0_100%] px-4"
            v-auto-animate
          >
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                required
                type="text"
                placeholder="Last Name"
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6"
                v-bind="componentField"
              />
            </label>

            <FormMessage class="-bottom-[20px] text-[12px] font-normal" />
          </FormItem>
        </FormField>
        <FormField
          :validate-on-blur="!isFieldDirty"
          v-slot="{ componentField }"
          name="email"
        >
          <FormItem
            class="sm:flex-[0_0_50%] flex-[0_0_100%] px-4"
            v-auto-animate
          >
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                required
                type="email"
                placeholder="Email"
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6"
                v-bind="componentField"
              />
            </label>

            <FormMessage class="-bottom-[20px] text-[12px] font-normal" />
          </FormItem>
        </FormField>

        <FormField
          :validate-on-blur="!isFieldDirty"
          v-slot="{ componentField }"
          name="phone"
        >
          <FormItem
            class="sm:flex-[0_0_50%] flex-[0_0_100%] px-4"
            v-auto-animate
          >
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                required
                type="phone"
                placeholder="Contact Number"
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6"
                v-bind="componentField"
              />
            </label>

            <FormMessage class="-bottom-[20px] text-[12px] font-normal" />
          </FormItem>
        </FormField>

        <div class="mt-12 text-right">
          <button
            type="submit"
            class="btn rounded-[30px] border-white border py-3 px-10"
          >
            <span class="btn__text mins text-white uppercase"> Next</span>
          </button>
        </div>
      </form>
    </div>

    <div v-else-if="currentStep === 2" class="h-auto">
      <div class="sm:text-[18px] text-[16px] text-white mx-5 font-medium mb-5">
        Personal Information
      </div>

      <form @submit.prevent="nextStep">
        <FormField
          :validate-on-blur="!isFieldDirty"
          v-slot="{ componentField }"
          name="occupation"
        >
          <FormItem
            class="sm:flex-[0_0_50%] flex-[0_0_100%] px-4"
            v-auto-animate
          >
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                type="text"
                placeholder="Current Occupation"
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6"
                v-bind="componentField"
              />
            </label>

            <FormMessage class="-bottom-[20px] text-[12px] font-normal" />
          </FormItem>
        </FormField>
        <FormField
          :validate-on-blur="!isFieldDirty"
          v-slot="{ componentField }"
          name="organization"
        >
          <FormItem
            class="sm:flex-[0_0_50%] flex-[0_0_100%] px-4"
            v-auto-animate
          >
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                type="text"
                placeholder="Company/Organization"
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6"
                v-bind="componentField"
              />
            </label>

            <FormMessage class="-bottom-[20px] text-[12px] font-normal" />
          </FormItem>
        </FormField>
        <FormField
          :validate-on-blur="!isFieldDirty"
          v-slot="{ componentField }"
          name="financialBackground"
        >
          <FormItem
            class="sm:flex-[0_0_50%] flex-[0_0_100%] px-4"
            v-auto-animate
          >
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                type="text"
                placeholder=" Financial Background "
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6"
                v-bind="componentField"
              />
            </label>

            <FormMessage class="-bottom-[20px] text-[12px] font-normal" />
          </FormItem>
        </FormField>
        <FormField
          :validate-on-blur="!isFieldDirty"
          v-slot="{ componentField }"
          name="linkedin"
        >
          <FormItem
            class="sm:flex-[0_0_50%] flex-[0_0_100%] px-4"
            v-auto-animate
          >
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                type="text"
                placeholder="LinkedIn Profile (optional)"
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6"
                v-bind="componentField"
              />
            </label>

            <FormMessage class="-bottom-[20px] text-[12px] font-normal" />
          </FormItem>
        </FormField>

        <div class="mt-12 text-right">
          <button
            @click="prevStep"
            class="btn rounded-[30px] mr-2 border-white border py-3 px-10"
          >
            <span class="btn__text mins text-white uppercase"> Back</span>
          </button>
          <button
            type="submit"
            class="btn rounded-[30px] border-white border py-3 px-10"
          >
            <span class="btn__text mins text-white uppercase"> Next</span>
          </button>
        </div>
      </form>
    </div>

    <div v-else-if="currentStep === 3" class="h-auto">
      <div class="sm:text-[18px] text-[16px] text-white mx-5 font-medium mb-5">
        Interest in Limitless Club
      </div>
      <form @submit.prevent="nextStep">
        <FormField
          :validate-on-blur="!isFieldDirty"
          v-slot="{ componentField }"
          name="reason"
        >
          <FormItem
            class="sm:flex-[0_0_50%] flex-[0_0_100%] px-4"
            v-auto-animate
          >
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                type="text"
                placeholder="Why do you want to join Limitless Club?"
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6"
                v-bind="componentField"
              />
            </label>

            <FormMessage class="-bottom-[20px] text-[12px] font-normal" />
          </FormItem>
        </FormField>
        <FormField
          :validate-on-blur="!isFieldDirty"
          v-slot="{ componentField }"
          name="source"
        >
          <FormItem
            class="sm:flex-[0_0_50%] flex-[0_0_100%] px-4"
            v-auto-animate
          >
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                type="text"
                placeholder="How did you hear about us?"
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6"
                v-bind="componentField"
              />
            </label>

            <FormMessage class="-bottom-[20px] text-[12px] font-normal" />
          </FormItem>
        </FormField>

        <FormField
          :validate-on-blur="!isFieldDirty"
          v-slot="{ componentField }"
          name="radio"
        >
          <FormItem
            class="sm:flex-[0_0_50%] flex-[0_0_100%] px-4"
            v-auto-animate
          >
            <div
              class="sm:text-[18px] mt-8 text-[16px] text-white font-medium mb-1"
            >
              Desired Benefits
            </div>
            <div class="text-white opacity-80 pb-2 pt-4">
              Select benefits of interest:
            </div>
            <RadioGroup class="mb-10 mt-16" v-bind="componentField">
              <div class="flex items-center space-x-2">
                <RadioGroupItem
                  id="option-exclusive"
                  value="Exclusive events"
                />
                <Label class="text-white" for="option-exclusive"
                  >Exclusive events</Label
                >
              </div>
              <div class="flex items-center space-x-2 ml-[15px] sm:ml-0 mt-3">
                <RadioGroupItem
                  id="option-networking"
                  value="Networking opportunities"
                />
                <Label class="text-white" for="option-networking"
                  >Networking opportunities</Label
                >
              </div>
              <div class="flex items-center space-x-2 ml-[15px] sm:ml-0 mt-3">
                <RadioGroupItem id="option-advisory" value="Advisory support" />
                <Label class="text-white" for="option-advisory"
                  >Advisory support</Label
                >
              </div>
              <div class="flex items-center space-x-2 ml-[15px] sm:ml-0 mt-3">
                <RadioGroupItem
                  id="option-investment"
                  value="Investment and finance support"
                />
                <Label class="text-white" for="option-investment"
                  >Investment and finance support</Label
                >
              </div>
              <div class="flex items-center space-x-2 ml-[15px] sm:ml-0 mt-3">
                <RadioGroupItem
                  id="option-lifestyle"
                  value="Lifestyle concierge services"
                />
                <Label class="text-white" for="option-lifestyle"
                  >Lifestyle concierge services</Label
                >
              </div>
            </RadioGroup>
          </FormItem>
        </FormField>

        <div class="mt-12 text-right">
          <button
            @click="prevStep"
            class="btn rounded-[30px] mr-2 border-white border py-3 px-10"
          >
            <span class="btn__text mins text-white uppercase"> Back</span>
          </button>
          <button
            type="submit"
            class="btn rounded-[30px] border-white border py-3 px-10"
          >
            <span class="btn__text mins text-white uppercase"> Next</span>
          </button>
        </div>
      </form>
    </div>
    <div v-else-if="currentStep === 4" class="h-auto">
      <form @submit.prevent="onSubmit">
        <FormField
          :validate-on-blur="!isFieldDirty"
          v-slot="{ componentField }"
          name="professionalReference"
        >
          <FormItem
            class="sm:flex-[0_0_50%] flex-[0_0_100%] px-4"
            v-auto-animate
          >
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                type="text"
                placeholder="Professional References (Names and Contact Information)"
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6"
                v-bind="componentField"
              />
            </label>

            <FormMessage class="-bottom-[20px] text-[12px] font-normal" />
          </FormItem>
        </FormField>

        <FormField
          :validate-on-blur="!isFieldDirty"
          v-slot="{ componentField }"
          name="additionalInfo"
        >
          <FormItem
            class="sm:flex-[0_0_50%] flex-[0_0_100%] px-4"
            v-auto-animate
          >
            <label class="rounded-3xl bg-[#9B9FAD] border-0" for="">
              <Input
                type="text"
                placeholder="Additional Information"
                class="rounded-3xl bg-[#9B9FAD] border-0 mt-4 py-6 pb-36"
                v-bind="componentField"
              />
            </label>

            <FormMessage class="-bottom-[20px] text-[12px] font-normal" />
          </FormItem>
        </FormField>

        <div class="mt-12 text-right">
          <button
            @click="prevStep"
            class="btn rounded-[30px] mr-2 border-white border py-3 px-10"
          >
            <span class="btn__text mins text-white uppercase"> Back</span>
          </button>
          <button
            type="submit"
            class="btn rounded-[30px] border-white border py-3 px-10"
          >
            <span class="btn__text mins text-white uppercase"> Send</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.file-input span {
  display: none;
}
.inputValue {
  transition: height 300ms;
}
.inputValue:focus {
  height: 60px;
}
.active .inputValue {
  height: 60px;
}
label {
  transition: color 300ms;
}
/* Обновление стилей для родительского элемента, чтобы изменить цвет label */
.active label {
  color: #979797;
}
.fileActive span,
.fileActive .fileIcon {
  color: #979797;
}
</style>
