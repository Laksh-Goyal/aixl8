import { ref, computed, onBeforeUnmount, onMounted } from "vue";
export function useOtpTimer(initialTime = 10) {
  const resendTimer = ref(initialTime);
  const canResend = ref(false);
  let timerInterval: ReturnType<typeof setInterval>;

  const startTimer = () => {
    canResend.value = false;
    resendTimer.value = initialTime;
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (resendTimer.value > 0) {
        resendTimer.value--;
      } else {
        canResend.value = true;
        clearInterval(timerInterval);
      }
    }, 1000);
  };

  const formattedTime = computed(() => {
    const minutes = Math.floor(resendTimer.value / 60);
    const seconds = resendTimer.value % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}`;
  });

  onMounted(() => startTimer());
  onBeforeUnmount(() => clearInterval(timerInterval));

  return { canResend, formattedTime, startTimer };
}
