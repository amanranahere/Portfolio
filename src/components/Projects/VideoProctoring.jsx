import ProjectTemplate from "./ProjectTemplate";
import { motion } from "framer-motion";
import VpsHero from "../../assets/images/vpsHero.webp";
import VpsWorking from "../../assets/images/vpsWorking.webp";
import VpsFeatures from "../../assets/images/vpsFeatures.webp";
import VpsAlerts from "../../assets/images/vpsAlerts.webp";
import VpsApplications from "../../assets/images/vpsApplications.webp";
import VpsTransparency from "../../assets/images/vpsTransparency.webp";
import VpsStart from "../../assets/images/vpsStart.webp";
import VpsSession from "../../assets/images/vpsSession.webp";
import VpsRules from "../../assets/images/vpsRules.webp";
import VpsSummary from "../../assets/images/vpsSummary.webp";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiTensorflow,
  SiMediapipe,
  SiReacthookform,
} from "react-icons/si";
import MaskingGrid from "../Animations/MaskingGrid";

function VideoProctoring() {
  const builtWith = [
    {
      name: "Next.js",
      logo: <SiNextdotjs className="w-6 h-6" />,
    },
    {
      name: "React",
      logo: <SiReact className="w-6 h-6" />,
    },
    {
      name: "TypeScript",
      logo: <SiTypescript className="w-6 h-6" />,
    },
    {
      name: "TensorFlow.js",
      logo: <SiTensorflow className="w-6 h-6" />,
    },
    {
      name: "MediaPipe",
      logo: <SiMediapipe className="w-6 h-6" />,
    },
    {
      name: "tailwindcss",
      logo: <SiTailwindcss className="w-6 h-6" />,
    },
    {
      name: "Zustand",
    },
    {
      name: "Framer Motion",
    },
    {
      name: "React Hook Form",
      logo: <SiReacthookform className="w-6 h-6" />,
    },
    {
      name: "jsPDF",
    },
  ];

  const delays = builtWith.map(() => Math.random() * 1.2);

  return (
    <ProjectTemplate
      projectName="VIDEO PROCTORING"
      projectTagline="A computer vision based proctoring system."
      projectLink="https://video-proctoring-project.vercel.app"
      projectVideo="/videos/vps_vid.mp4"
      projectYear="2025"
      projectOverview="Video Proctoring System is a proof-of-concept web app that shows how remote exams and interviews can be monitored automatically. It analyzes the candidate's camera feed in real time and flags suspicious activity such as a missing face, multiple faces, looking away from the screen, or an unauthorized phone, book, or laptop. Every event is logged with a timestamp and a point deduction, and the session ends with a summary report."
      projectMaking01="The detection runs entirely in the browser. MediaPipe Face Mesh tracks the candidate's face to tell when it is missing, turned away, or not alone, while TensorFlow.js with the COCO-SSD model looks for phones, books, and laptops in the same video feed."
      projectMaking02="Raw detections are noisy, so each rule has its own threshold. Looking away only counts after five seconds, a missing face after ten, and repeated object warnings are spaced out so the log stays readable. Zustand holds the session state and logs that feed the live alerts and the final summary."
      projectCodeLink="https://github.com/amanranahere/video-proctoring-system"
      projectBuiltWith={
        <>
          {builtWith.map((item, index) => (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: delays[index], duration: 0.5 }}
              viewport={{ once: true }}
              key={item.name}
              className="border border-[#6b6b6c] flex items-center gap-2 py-1 px-2"
            >
              {item.logo && item.logo}
              <span className="leading-tight">{item.name}</span>
            </motion.div>
          ))}
        </>
      }
      projectImages={
        <div className="gap-4">
          <div className="h-full flex flex-wrap justify-between">
            <div className="md:w-[49.3%] mb-5 relative">
              <img src={VpsHero} alt="Video Proctoring Hero" />

              <MaskingGrid
                color="#161616"
                rowSizes={{ sm: 30, md: 45, lg: 120 }}
                columnSizes={{ sm: 60, md: 90, lg: 120 }}
              />
            </div>

            <div className="md:w-[49.3%] mb-5 relative">
              <img src={VpsWorking} alt="Video Proctoring How It Works" />

              <MaskingGrid
                color="#161616"
                rowSizes={{ sm: 30, md: 45, lg: 120 }}
                columnSizes={{ sm: 60, md: 90, lg: 120 }}
              />
            </div>

            <div className="md:w-[49.3%] mb-5 relative">
              <img src={VpsFeatures} alt="Video Proctoring Features" />

              <MaskingGrid
                color="#161616"
                rowSizes={{ sm: 30, md: 45, lg: 120 }}
                columnSizes={{ sm: 60, md: 90, lg: 120 }}
              />
            </div>

            <div className="md:w-[49.3%] mb-5 relative">
              <img src={VpsAlerts} alt="Video Proctoring Real-Time Alerts" />

              <MaskingGrid
                color="#161616"
                rowSizes={{ sm: 30, md: 45, lg: 120 }}
                columnSizes={{ sm: 60, md: 90, lg: 120 }}
              />
            </div>

            <div className="md:w-[49.3%] mb-5 relative">
              <img src={VpsApplications} alt="Video Proctoring Applications" />

              <MaskingGrid
                color="#161616"
                rowSizes={{ sm: 30, md: 45, lg: 120 }}
                columnSizes={{ sm: 60, md: 90, lg: 120 }}
              />
            </div>

            <div className="md:w-[49.3%] mb-5 relative">
              <img src={VpsTransparency} alt="Video Proctoring Transparency" />

              <MaskingGrid
                color="#161616"
                rowSizes={{ sm: 30, md: 45, lg: 120 }}
                columnSizes={{ sm: 60, md: 90, lg: 120 }}
              />
            </div>

            <div className="md:w-[49.3%] mb-5 relative">
              <img src={VpsStart} alt="Video Proctoring Start Session" />

              <MaskingGrid
                color="#161616"
                rowSizes={{ sm: 30, md: 45, lg: 120 }}
                columnSizes={{ sm: 60, md: 90, lg: 120 }}
              />
            </div>

            <div className="md:w-[49.3%] mb-5 relative">
              <img src={VpsSession} alt="Video Proctoring Live Session" />

              <MaskingGrid
                color="#161616"
                rowSizes={{ sm: 30, md: 45, lg: 120 }}
                columnSizes={{ sm: 60, md: 90, lg: 120 }}
              />
            </div>

            <div className="md:w-[49.3%] mb-5 relative">
              <img src={VpsRules} alt="Video Proctoring Points Rules" />

              <MaskingGrid
                color="#161616"
                rowSizes={{ sm: 30, md: 45, lg: 120 }}
                columnSizes={{ sm: 60, md: 90, lg: 120 }}
              />
            </div>

            <div className="md:w-[49.3%] mb-5 relative">
              <img src={VpsSummary} alt="Video Proctoring Interview Summary" />

              <MaskingGrid
                color="#161616"
                rowSizes={{ sm: 30, md: 45, lg: 120 }}
                columnSizes={{ sm: 60, md: 90, lg: 120 }}
              />
            </div>
          </div>
        </div>
      }
    />
  );
}

export default VideoProctoring;
