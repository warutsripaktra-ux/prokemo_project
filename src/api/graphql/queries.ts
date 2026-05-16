/**
 * GraphQL Queries
 * 
 * รวม query ทั้งหมดสำหรับ Pokemon API ไว้ในไฟล์เดียว
 * แยกออกจาก component เพื่อให้ API layer สะอาด
 */
import { gql } from "@apollo/client/core";

/**
 * ดึงข้อมูล Pokemon ตัวเดียวตามชื่อ พร้อมรายละเอียดทั้งหมด:
 * - ข้อมูลพื้นฐาน (ชื่อ, เลข, ประเภท, การจำแนก)
 * - สถิติ (CP, HP, ส่วนสูง, น้ำหนัก, อัตราหนี)
 * - ความต้านทาน & จุดอ่อน
 * - ท่าโจมตี (เร็ว + พิเศษ)
 * - สายวิวัฒนาการพร้อมเงื่อนไข
 */
export const GET_POKEMON = gql`
  query GetPokemon($name: String!) {
    pokemon(name: $name) {
      id
      number
      name
      weight {
        minimum
        maximum
      }
      height {
        minimum
        maximum
      }
      classification
      types
      resistant
      weaknesses
      fleeRate
      maxCP
      maxHP
      image
      attacks {
        fast {
          name
          type
          damage
        }
        special {
          name
          type
          damage
        }
      }
      evolutions {
        id
        number
        name
        image
        types
      }
      evolutionRequirements {
        amount
        name
      }
    }
  }
`;

/**
 * ดึงรายการ Pokemon หลายตัว (ใช้สำหรับ autocomplete / เรียกดูทั้งหมด)
 */
export const GET_POKEMONS = gql`
  query GetPokemons($first: Int!) {
    pokemons(first: $first) {
      id
      number
      name
      image
      types
      maxCP
      maxHP
    }
  }
`;
