import React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';

const Skills = () => {

const [skillslist, setSkillsList] = useState([]);

const fetchSkills = async () => {
    try {
        const response = await axios.get('http://localhost:4000/api/skills?page=1&limit=10');
        setSkillsList(response.data.skills);
    } catch (error) {
        console.error('Error fetching skills:', error);
    }       
}

useEffect(() => {
    fetchSkills();
}, []);

    return (
        <div>
            <h1>Please Add some skills from here</h1>
            <ul>
                {skillslist.map((skill, index) => (
                 <li key={index}><input type="checkbox" key={index} value={skill.name} />{skill.name}</li>
                ))}
            </ul>
        </div>
  
);
}
export default Skills;