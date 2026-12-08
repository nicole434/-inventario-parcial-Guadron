import {format, formatDistanceToNow} from "date-fns";
import {es} from "date-fns/locale";

export function fechaLarga(fecha){
    return format(new Date(fecha),"d'de' MMM 'de' yyyy", {locale: es});    
}

export function haceCuanto(fecha){
    return formatDistanceToNow(new Date(fecha), {addSuffix:true, locale:es});
}
