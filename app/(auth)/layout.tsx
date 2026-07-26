
export default async function AuthLayout({ children }: {
  children: React.ReactNode;
}) {

  return (
    <div className="min-h-svh flex flex-col lg:flex-row">
      <div className="lg:flex-[1_1_35%] xl:flex-[1_1_30%] p-4 sm:p-6 lg:p-8  flex flex-col justify-center order-2 lg:order-1">
        <div className=" mx-auto w-full">
          {children}
        </div>
      </div>
    </div>
  );
}