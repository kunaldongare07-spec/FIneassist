function goToCalculator(type) {
  window.location.href = `/calculators?loan=${type}`;
}

function handleLogin(e) {
  e.preventDefault();

  alert("An OTP has been sent to your Aadhar-linked mobile number.");

  setTimeout(() => {
    window.location.href = "/onboarding";
  }, 1000);
}

function handleSignup() {
  alert("An OTP has been sent to your Aadhar-linked mobile number.");

  setTimeout(() => {
    window.location.href = "/onboarding";
  }, 1000);
}
