import UploadWizard from "@/components/Simulation/UploadWizard";

export default function CreatePage() {
    return (
        <div>
            <h1 style={{ marginBottom: '20px', textAlign: 'center' }}>Nueva Simulación</h1>
            <UploadWizard />
        </div>
    );
}
