import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css'; // Don't forget this import!
import SubHeading from '../utilities/SubHeading';
import Paragraph from '../utilities/paragraph';
import './components.css';


function CalorieProgress() {
    const targetCalories = 2200;
    const caloriesEaten = 342;
    const caloriesLeft = targetCalories - caloriesEaten;
    const percentage = (caloriesEaten / targetCalories) * 100;

    return (
        <div className="calorie-card">
            <div className="calorie-header">
                <SubHeading text="CALORIES" />
                <span className="dot"></span>
            </div>
            
            <div className="progress-wrapper">
                <CircularProgressbar 
                    value={percentage} 
                    text={`${caloriesLeft}`}
                    styles={buildStyles({
                        pathColor: '#6366f1', // Modern Indigo
                        textColor: '#1e293b',
                        trailColor: '#f1f5f9',
                        strokeLinecap: 'round',
                        pathTransitionDuration: 0.5,
                    })}
                />
                <div className="progress-label">kcal left</div>
            </div>

            <div className="calorie-stats">
                <Paragraph text={`${caloriesEaten} eaten`} />
                <div className="divider"></div>
                <Paragraph text={`${targetCalories} target`} />
            </div>
        </div>
    );
}

export default CalorieProgress;