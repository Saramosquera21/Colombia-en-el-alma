import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import Image from 'next/image'

interface StudentCardProps {
  name: string
  program: string
  photoUrl: string
  bio: string
}

export default function StudentCard({ name, program, photoUrl, bio }: StudentCardProps) {
  return (
    <Card className="w-full max-w-md mx-auto bg-gradient-to-b from-indigo-50 to-white border-indigo-100 shadow-md">
      <CardHeader className="flex flex-col items-center text-center pb-2">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg mb-4 bg-slate-200">
          <Image 
            src={photoUrl} 
            alt={name} 
            width={128}
            height={128}
            className="w-full h-full object-cover" 
          />
        </div>
        <CardTitle className="text-indigo-900">{name}</CardTitle>
        <span className="text-sm font-medium text-indigo-500 uppercase tracking-wider mt-1">{program}</span>
      </CardHeader>
      <CardContent className="text-center text-slate-600 italic">
        &ldquo;{bio}&rdquo;
      </CardContent>
    </Card>
  )
}