import React from "react";

// Navbar Brand Chart Logo (3 ascending bars with electric blue gradient)
export const BrandChartLogo: React.FC<{ className?: string; size?: number }> = ({
  className = "",
  size = 28,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect x="2" y="16" width="6" height="10" rx="2" fill="#0084FF" />
    <rect x="11" y="9" width="6" height="17" rx="2" fill="#00A3FF" />
    <rect x="20" y="3" width="6" height="23" rx="2" fill="#38BDF8" />
  </svg>
);

// Excel Logo
export const ExcelIcon: React.FC<{ className?: string; size?: number }> = ({
  className = "",
  size = 32,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect width="48" height="48" rx="10" fill="#107C41" />
    <path
      d="M38 10H20C18.8954 10 18 10.8954 18 12V16H36C37.1046 16 38 16.8954 38 18V36C38 37.1046 37.1046 38 36 38H18V36C18 37.1046 18.8954 38 20 38H38C39.1046 38 40 37.1046 40 36V12C40 10.8954 39.1046 10 38 10Z"
      fill="#185C37"
      fillOpacity="0.3"
    />
    <rect x="8" y="12" width="22" height="24" rx="4" fill="#0E6435" />
    <path
      d="M14.5 18L18.5 24L14.5 30H17.5L19.8 25.8L22.1 30H25L21.1 24L25 18H22.1L19.8 22.2L17.5 18H14.5Z"
      fill="white"
    />
  </svg>
);

// Python Logo
export const PythonIcon: React.FC<{ className?: string; size?: number }> = ({
  className = "",
  size = 32,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 110 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M54.1 3.5C27.6 3.5 29.2 15 29.2 15L29.3 26.9H54.7V30.5H19.2C8.3 30.5 1.8 37.1 1.8 48.6C1.8 62.3 8.9 66.3 16.8 66.3H24.3V56.2C24.3 43.6 34.6 43.4 34.6 43.4H59.9C69.6 43.4 76.5 35.8 76.5 26.9C76.5 16.2 68.6 3.5 54.1 3.5ZM43 11.8C46.1 11.8 48.6 14.3 48.6 17.4C48.6 20.5 46.1 23 43 23C39.9 23 37.4 20.5 37.4 17.4C37.4 14.3 39.9 11.8 43 11.8Z"
      fill="#387EB8"
    />
    <path
      d="M55.9 106.5C82.4 106.5 80.8 95 80.8 95L80.7 83.1H55.3V79.5H90.8C101.7 79.5 108.2 72.9 108.2 61.4C108.2 47.7 101.1 43.7 93.2 43.7H85.7V53.8C85.7 66.4 75.4 66.6 75.4 66.6H50.1C40.4 66.6 33.5 74.2 33.5 83.1C33.5 93.8 41.4 106.5 55.9 106.5ZM67 98.2C63.9 98.2 61.4 95.7 61.4 92.6C61.4 89.5 63.9 87 67 87C70.1 87 72.6 89.5 72.6 92.6C72.6 95.7 70.1 98.2 67 98.2Z"
      fill="#FFE052"
    />
  </svg>
);

// Pandas Logo
export const PandasIcon: React.FC<{ className?: string; size?: number }> = ({
  className = "",
  size = 32,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect x="8" y="8" width="6" height="32" rx="3" fill="#130654" />
    <rect x="18" y="14" width="6" height="26" rx="3" fill="#FF4A00" />
    <rect x="28" y="6" width="6" height="28" rx="3" fill="#E70488" />
    <rect x="38" y="16" width="6" height="24" rx="3" fill="#130654" />
  </svg>
);

// Power BI Logo
export const PowerBIIcon: React.FC<{ className?: string; size?: number }> = ({
  className = "",
  size = 32,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect x="8" y="24" width="8" height="18" rx="3" fill="#F2C811" fillOpacity="0.85" />
    <rect x="20" y="14" width="8" height="28" rx="3" fill="#F2C811" />
    <rect x="32" y="6" width="8" height="36" rx="3" fill="#E8B000" />
  </svg>
);
