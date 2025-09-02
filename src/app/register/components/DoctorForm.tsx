import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const doctorSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Valid email required"),
    password: z.string().min(6, "Min 6 characters"),
    photo_url: z
        .string()
        .url("Must be a valid URL")
        .optional()
        .or(z.literal("")),
    specialization: z.string().min(1, "Select a specialization"),
});

type DoctorForm = z.infer<typeof doctorSchema>;

type DoctorFormProps = {
    onSubmit: (values: DoctorForm) => void;
    isSubmitting: boolean;
    specializations: string[] | null;
    specError: string | null;
};

const DoctorForm = ({
    onSubmit,
    isSubmitting,
    specializations,
    specError,
}: DoctorFormProps) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<DoctorForm>({ resolver: zodResolver(doctorSchema) });

    return (
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
                <label className="block text-sm font-medium text-gray-800">
                    Name
                </label>
                <input
                    {...register("name")}
                    className="mt-1 w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="Dr. John Smith"
                />
                {errors.name && (
                    <p className="mt-1 text-xs text-red-600">
                        {errors.name.message}
                    </p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-800">
                    Email
                </label>
                <input
                    type="email"
                    {...register("email")}
                    className="mt-1 w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="dr.smith@example.com"
                />
                {errors.email && (
                    <p className="mt-1 text-xs text-red-600">
                        {errors.email.message}
                    </p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-800">
                    Password
                </label>
                <input
                    type="password"
                    {...register("password")}
                    className="mt-1 w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="••••••••"
                />
                {errors.password && (
                    <p className="mt-1 text-xs text-red-600">
                        {errors.password.message}
                    </p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-800">
                    Specialization
                </label>
                <select
                    {...register("specialization")}
                    className="mt-1 w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
                    defaultValue=""
                >
                    <option value="" disabled>
                        {specError ? "Failed to load" : "Select specialization"}
                    </option>
                    {specializations?.map((s) => (
                        <option key={s} value={s}>
                            {s}
                        </option>
                    ))}
                </select>
                {errors.specialization && (
                    <p className="mt-1 text-xs text-red-600">
                        {errors.specialization.message}
                    </p>
                )}
                {specError && (
                    <p className="mt-1 text-xs text-red-600">{specError}</p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-800">
                    Photo URL (optional)
                </label>
                <input
                    {...register("photo_url")}
                    className="mt-1 w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="https://…"
                />
                {errors.photo_url && (
                    <p className="mt-1 text-xs text-red-600">
                        {errors.photo_url.message}
                    </p>
                )}
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
            >
                {isSubmitting ? "Creating account..." : "Create Doctor Account"}
            </button>
        </form>
    );
};

export default DoctorForm;
export type { DoctorForm as DoctorFormData };
