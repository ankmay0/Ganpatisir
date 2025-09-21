"use client";
import React from 'react'
import ProfessorProfile from '@/components/ProfessorProfile'
import LatestPublications from '@/components/LatestPublications'
import LatestPublicationsCompo from '@/components/LatestPublicationsCompo'


const Publications = () => {
  return (
    <div>
      <ProfessorProfile/>
      <LatestPublications />
      <LatestPublicationsCompo />
    </div>
  )
}

export default Publications