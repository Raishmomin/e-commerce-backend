export default function errorHandler(err: any, req: any, res: any, next: any) {
  console.error(err);
  const statusCode = err.statusCode || 500;
  res
    .status(statusCode)
    .json({ message: err.message || "Internal Server Error", success: false });
}
