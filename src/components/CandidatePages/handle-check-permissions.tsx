import React, { useState } from "react";
import { Card, CardBody, Button, Checkbox } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate,useParams } from "react-router-dom";

interface AssessmentPermissionModalProps {
  onPermissionsGranted?: () => void;
  onCancel?: () => void;
}

const AssessmentPermissionModal: React.FC<AssessmentPermissionModalProps> = ({ 
  onPermissionsGranted,
  onCancel 
}) => {
  const [agreedToPolicy, setAgreedToPolicy] = useState(false);
  const [isCheckingPermissions, setIsCheckingPermissions] = useState(false);
  const navigate = useNavigate();
const { id } = useParams<{ id: string }>();

  const handleCheckPermissions = async () => {
    if (!agreedToPolicy) {
      alert("Please agree to the proctoring & test integrity policy");
      return;
    }

    setIsCheckingPermissions(true);

    try {
      // Request fullscreen
      const elem = document.documentElement;
      if (elem.requestFullscreen) {
        await elem.requestFullscreen();
      }

      // Request camera and microphone permissions
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: true 
      });

      // If permissions granted successfully
      console.log("Permissions granted", stream);
      
      // Call the success callback
      if (onPermissionsGranted) {
        onPermissionsGranted();
      }

      // Stop the stream after checking (we'll restart it when needed)
      stream.getTracks().forEach(track => track.stop());

      navigate(`/assessment/${id}/running`);
    } catch (error) {
      console.error("Permission error:", error);
      alert("Please allow fullscreen, camera and microphone permissions to start the assessment.");
    } finally {
      setIsCheckingPermissions(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-200 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-cyan-200 rounded-full opacity-10 blur-2xl"></div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-2xl px-6">
        <Card className="shadow-2xl border border-gray-200">
          <CardBody className="p-10">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                <Icon icon="lucide:shield-check" width={40} className="text-blue-600" />
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-900 text-center mb-4">
              Ready to Start?
            </h1>

            {/* Description */}
            <p className="text-gray-600 text-center mb-8">
              Fullscreen and Camera/Microphone permissions are required to start the assessment.
            </p>

            {/* Requirements List */}
            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Icon icon="lucide:check-circle" width={20} className="text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">The test runs in fullscreen</span>
                </li>
                <li className="flex items-start gap-3">
                  <Icon icon="lucide:video" width={20} className="text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Webcam monitoring (AI proctoring) will be active</span>
                </li>
                <li className="flex items-start gap-3">
                  <Icon icon="lucide:alert-triangle" width={20} className="text-amber-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Exiting fullscreen may trigger warnings or auto-submit</span>
                </li>
              </ul>
            </div>

            {/* Checkbox */}
            <div className="mb-6">
              <Checkbox
                isSelected={agreedToPolicy}
                onValueChange={setAgreedToPolicy}
                color="primary"
                size="lg"
              >
                <span className="text-gray-700 font-medium">
                  I agree to the proctoring & test integrity policy
                </span>
              </Checkbox>
            </div>

            {/* Button */}
            <Button
              color="primary"
              size="lg"
              className="w-full font-semibold text-base"
              onPress={handleCheckPermissions}
              isDisabled={!agreedToPolicy || isCheckingPermissions}
              isLoading={isCheckingPermissions}
            >
              {isCheckingPermissions ? "Checking Permissions..." : "Check & Enable Permissions"}
            </Button>

            {/* Footer Note */}
            <p className="text-sm text-gray-500 text-center mt-6">
              Fullscreen required. Please allow fullscreen to start the test.
            </p>

            {/* Cancel Button (Optional) */}
            {onCancel && (
              <Button
                variant="light"
                size="sm"
                className="w-full mt-3"
                onClick={onCancel}
              >
                Cancel
              </Button>
            )}
          </CardBody>
        </Card>

        {/* Privacy Notice */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
            <Icon icon="lucide:lock" width={16} />
            Your privacy is protected. Recordings are used only for assessment integrity.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AssessmentPermissionModal;