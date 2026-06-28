import { FC } from "react";

interface ErrorMessageProps {
  message: string;
}

/**
 *
 * @param message Message to display
 * @returns
 */
const ErrorMessage: FC<ErrorMessageProps> = ({
  message,
}: {
  message: string;
}) => {
  return (
    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
      {message}
    </div>
  );
};

export default ErrorMessage;
