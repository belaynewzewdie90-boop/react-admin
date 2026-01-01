import "./widgetSm.css";
import { Visibility } from "@mui/icons-material";

export default function WidgetSm() {
  const members = [
    {
      name: "Belaynew Zewdie",
      title: "Software Engineer",
      img: "https://media.istockphoto.com/id/1435220822/photo/african-american-software-developer.jpg?s=612x612&w=0&k=20&c=JESGRQ2xqRH9ZcJzvZBHZIZKVY8MDejBSOfxeM-i5e4=",
    },
    {
      name: "Melat Rossa",
      title: "Designer",
      img: "https://media.gettyimages.com/id/1587604256/photo/portrait-lawyer-and-black-woman-with-tablet-smile-and-happy-in-office-workplace-african.jpg?s=612x612&w=0&k=20&c=n9yulMNKdIYIQC-Qns8agFj6GBDbiKyPRruaUTh4MKs=",
    },
    {
      name: "Maritu Sendek",
      title: "Marketing Manager",
      img: "https://img.freepik.com/premium-photo/business-happy-black-woman-face-with-mockup-startup-growth-confidence-office-african-lady-portrait-smile-entrepreneur-marketing-agency-manager-creativity-with-space_590464-438117.jpg",
    },
    {
      name: "John Doe",
      title: "CEO",
      img: "https://img.freepik.com/premium-photo/happy-mature-male-business-leader-head-shot-portrait-confident-middle-aged-50s-businessman-ceo-executive-formal-suit-looking-camera-smiling-standing-office-window-job-success-concept_656932-4862.jpg",
    },
    {
      name: "Jane Smith",
      title: "Product Manager",
      img: "https://media.istockphoto.com/id/2004891076/photo/confident-smiling-professional-mid-aged-business-woman-in-office-portrait.jpg?s=612x612&w=0&k=20&c=l6n-5Sb-qGq41cX5vQDK6T5njg2b084i85QjuHsymNk=",
    },
  ];

  const handleDisplay = (member) => {
    alert(
      `Member Details:\n\nName: ${member.name}\nJob Title: ${member.title}`
    );
  };

  return (
    <div className="widgetSm">
      <span className="widgetSmTitle">New Join Members</span>
      <ul className="widgetSmList">
        {members.map((member, index) => (
          <li className="widgetSmListItem" key={index}>
            <img src={member.img} alt={member.name} className="widgetSmImg" />
            <div className="widgetSmUser">
              <span className="widgetSmUsername">{member.name}</span>
              <span className="widgetSmUserTitle">{member.title}</span>
            </div>
            <button
              className="widgetSmButton"
              onClick={() => handleDisplay(member)}
            >
              <Visibility className="widgetSmIcon" />
              Display
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
