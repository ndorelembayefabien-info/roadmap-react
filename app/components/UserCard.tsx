'use client';

import { UserCardProps } from "../types";
import './UserCard.css';

export function UserCard({name, age, isStudent}:UserCardProps){
    return(
        <div className="user-card">
            <h2 className="user-card__name">{name}</h2>
            <p className="user-card__age">Age: {age}</p>
            <p className="user-card__status">Is Student: {isStudent ? 'Yes' : 'No'}</p>
        </div>
    )
}