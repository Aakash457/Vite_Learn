import { USERS } from "../../data/data";
import StudentCard from "./studentCard";
import styles from "./student.module.css";

const Students = (props) => {
  return (
    <div className={styles.conatiner}>
      <h2 className={styles.heading}>Students</h2>
      <div className={styles.list}>
        <StudentCard user={USERS[0]} />
        <StudentCard user={USERS[1]} />
        <StudentCard user={USERS[2]} />
        <StudentCard user={USERS[3]} />
      </div>
    </div>
  );
};

export default Students;
