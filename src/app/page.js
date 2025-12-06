import Image from "next/image";
import styles from "./page.module.css";

import {db} from "../lib/db.js";

export default function Home() {


  //find all fighters in a fight, then sort by fight.

  let count = 0;
  

  //select the fight ID and name of all a side fighters
  //select the fight ID and name of all b side fighters
  //print them all, sorted by fight so that a=side is next to b side

  let query = `


              SELECT fights.card_id AS cardID, fights.id AS fightID, fighters.first_name AS first, fighters.last_name AS last FROM 
              fighters 
              JOIN fights 
                ON fighters.id = fights.fighter_1_id
              WHERE fights.card_id=1

              UNION ALL

              SELECT fights.card_id, fights.id, fighters.first_name, fighters.last_name FROM
              fighters
              JOIN fights
                ON fighters.id = fights.fighter_2_id
              WHERE fights.card_id=1
            


              ORDER BY fights.id



  `;

  let fight_fighters = db.prepare(query);
  let jsondata = fight_fighters.all();

  console.log(jsondata);




  return (
    <div>

      <h1>When is the fight?</h1>


      <ul>
      {jsondata.map( (row, i) => 
          (
            <li key={i}>
              {row.first} {row.last}
            </li>
          )
        ) 
      }

      </ul>
      <p>test</p>
    </div>
  );
}
