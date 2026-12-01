import React from 'react';
import { track } from '../../utils/analytics';
import printer from '../../assets/resume/printer.gif';
// CUSTOMIZE: replace public/Aryan_Jalota_Resume.pdf to update the downloadable
// resume. It is served as-is (no content hash), so the URL never changes:
//   https://aryanj108.github.io/os/Aryan_Jalota_Resume.pdf
//   https://aryanj108.github.io/Aryan_Jalota_Resume.pdf  (copied to the site root
//   by .github/workflows/deploy.yml)
const Resume = `${process.env.PUBLIC_URL}/Aryan_Jalota_Resume.pdf`;

export interface ResumeDownloadProps {
    altText?: string;
}

const ResumeDownload: React.FC<ResumeDownloadProps> = ({ altText }) => {
    return (
        <div style={styles.resumeContainer}>
            <img style={styles.resumePrinter} alt="" src={printer} />
            <div style={styles.resumeContainerText}>
                <h3>{altText ? altText : 'Looking for my resume?'}</h3>
                <a
                    rel="noreferrer"
                    target="_blank"
                    href={Resume}
                    onClick={() => track('resume-download')}
                >
                    <p>Click here to download it!</p>
                </a>
            </div>
        </div>
    );
};

const styles: StyleSheetCSS = {
    resumeContainer: {
        backgroundColor: 'white',
        padding: 12,
        boxSizing: 'border-box',
        border: '2px solid black',
        borderLeftWidth: 0,
        borderRightWidth: 0,
        width: '100%',
        alignItems: 'center',
    },
    resumeContainerText: {
        flexDirection: 'column',
    },
    resumePrinter: {
        width: 56,
        height: 48,
        paddingRight: 24,
    },
};

export default ResumeDownload;
