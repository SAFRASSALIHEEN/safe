'use client';

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import ThemeToggle from "@/components/common/ThemeTabSwitcher";
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from "@/store";
import Image from "next/image";
import { AuthService } from "@/services/authService";
import { BlacklistService } from "@/services/blacklistSerivces/blacklistService";
import { CustomDialog } from "@/components/alerts/CustomDialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { blacklistModel, BlackNumber } from "@/models/blacklist_models/blacklistModel";
import fraud from "@/assets/icons/fraud.svg";
import spam from "@/assets/icons/spam.svg";
import payment from "@/assets/icons/payment.svg";
import { Edit, Trash, ChevronDown, ChevronLast, ChevronRight, ChevronFirst, ChevronLeft, ArrowUpDown, Plus, CloudUpload, X, DownloadCloud, Download } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow, } from "@/components/ui/table"
import { Button } from "@/components/ui/button";
import DeleteAlertDialog from "@/components/alerts/CustomAlertDialog";
import { Product, User } from "@/models/auth_models/userModel";
import { twoFactorSuccess, selectUser, setCurrentProduct, twoFactorlogout, selectCurrentProduct } from "@/store/slices/auth/twoFactor.Slice";
import { SelectedProduct } from "@/models/auth_models/selectedProductModel";
import { useAppSelector } from "@/store/hooks";
import { toast } from "sonner";
import { UploadData } from "@/models/blacklist_models/bulkBlacklistModel";
import { resetUploadState } from "@/store/slices/blacklist/bulkBlacklistSlice";
import { resetBlacklistState } from "@/store/slices/blacklist/blacklistSlice";



export default function Home() {

  const [phoneNumber, setpPhoneNumber] = useState("");
  const [description, setDescription] = useState("");
  const [updatePhoneNumber, setpUpdatePhoneNumber] = useState("");
  const [updateDescription, setUpdateDescription] = useState("");
  const [errors, setErrors] = useState<{ phoneNumber?: string; description?: string }>({});
  const [selection, setSelection] = useState("Fraud");
  const options = ["Spam", "Extortion", "Fraud"];
  const [search, setSearch] = useState<string>('');
  const [sort, setSort] = useState<string>('');
  const [pages, setPages] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const dispatch = useDispatch<AppDispatch>();
  const blacklistState = useSelector((state: RootState) => state.blacklist);
  const blacklistItems: BlackNumber[] = blacklistState.items;
  const router = useRouter();
  const numberOptions = [5, 10, 15, 20];
  const baseClasses = "px-3 py-1 flex flex-row items-center justify-center rounded-md text-sm font-medium border";
  const [open, setOpen] = useState(false);
  const [openCreateBlacklist, setOpenCreateBlacklist] = useState(false);
  const [selectedItem, setSelectedItem] = useState<BlackNumber | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [bulkErrrOpen, setBulkErrrOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const { loading, error, data } = useAppSelector((state) => state.bulkBlacklist);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [listId, setListId] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // const blacklistItems: BlackNumber[] = blacklistState.items;


  const handleSelect = (value: number) => {
    setPageSize(value);
  };
  const handlePages = (value: any): void => {
    setPages(value);
  };
  const handleSort = (value: string): void => {
    setSort(value);
  };

  const handleSearch = (event: any) => {
    setSearch(event.target.value);
  }


  const currentTenantId: any = useSelector(selectCurrentProduct)?.tenant_id;

  useEffect(() => {
    (async () => {

      await BlacklistService.getBlacklist(dispatch, currentTenantId, search, sort, pages, pageSize);
      dispatch(resetUploadState());
    })();
  }, [dispatch, search, sort, pages, pageSize]);


  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setSelectedFile(event.target.files[0]);
    } else {
      setSelectedFile(null);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click(); // Trigger the click event on the hidden input
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedFile) {
      toast.error('Please enter an ID and select a file to upload.');
      return;
    }

    const uploadPayload: UploadData = {
      id: currentTenantId,
      numberListFile: selectedFile,
    };

    try {
      // Call the service method to handle the upload logic
      await BlacklistService.createBulkBlacklist(
        uploadPayload,
        dispatch,
        search,
        sort,
        pages,
        pageSize
      ).then((value) => {
        if (value.error) {
          setBulkErrrOpen(true);
        }
      });

      // Reset form fields after the service call completes
      setSelectedFile(null);
      setListId('');
      // Manually clear the file input element's value (HTML spec)
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

    } catch (err) {
      // Errors and toasts are generally handled by the service layer,
      // but this catch can be used for any unexpected issues at the component level.
      console.error("Upload process failed in component:", err);
    }
  };






  const currentProduct = useSelector(selectCurrentProduct);

  console.log(currentProduct?.tenant_name);


  const handleLogout = async () => {
    // removeAuthToken();
    // router.push('/login'); // Redirect to login after logout

    await AuthService.logout(dispatch, router);
  };

  const validateForm = () => {
    const newErrors: { phoneNumber?: string; description?: string } = {};

    if (!phoneNumber) newErrors.phoneNumber = 'Phone number is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateUpdateForm = () => {
    const newErrors: { phoneNumber?: string; } = {};

    if (!updatePhoneNumber) newErrors.phoneNumber = 'Phone number is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };



  const createBlackList = async () => {

    if (validateForm()) {



      const body = {
        "tenant_id": currentTenantId,
        "phone_number": phoneNumber,
        "category": selection,
        "description": description
      }

      console.log(body);
      dispatch(resetBlacklistState());
      await BlacklistService.createBlacklist(body, currentTenantId,
        search, sort, pages, pageSize,
        dispatch).then((value) => {
          if (value?.success == true) {

            setOpenCreateBlacklist(false)
          }
        });
    }

  }

  const updateBlackList = async (blackNumberID: number) => {

    if (validateUpdateForm()) {

      const body = {
        "phone_number": updatePhoneNumber,
      }

      console.log(body);

      await BlacklistService.updateBlacklist(body, blackNumberID, dispatch,
        currentTenantId, search, sort, pages, pageSize).then((value) => {
          if (value?.success == true) {
            setOpen(false)
          }
        });
    }

  }

  const deleteBlackList = async (blackNumberID: number) => {

    await BlacklistService.deleteBlacklist(blackNumberID, dispatch, currentTenantId,
      search, sort, pages, pageSize);
  }




  const handleCsvDownload = async () => {
    await BlacklistService.getBulkBlacklistDownload();
  };

  function getItemCategoryClasses(category: string) {
    switch (category.toLowerCase()) { // Ensure case-insensitivity
      case "spam":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "fraud":
        return "bg-red-50 text-red-700 border-red-200";
      case "extortion":
        return "bg-cyan-50 text-cyan-700 border-cyan-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  }



  const handleItemClick = (item: BlackNumber) => {
    setSelectedItem(item);
    setpUpdatePhoneNumber(item.phone_number)
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
    setSelectedItem(null);
  };
  const handleCloseCreateBlacklist = () => {
    setOpenCreateBlacklist(false);
  };

  const handleOpenCreateBlacklist = () => {
    setOpenCreateBlacklist(true);
  };


  const handleComplexConfirm = () => {
    alert(`Name: ${name}, Email: ${phoneNumber}, Selected: ${selection}`);
  };



  return (

    <div className="p-4 dark:bg-[#1E293B] bg-gray-50 text-black dark:text-white ">
      <div className="flex items-center justify-center mt-1 flex-col h-full">
        {/* Main Content Container */}
        <div className="w-full md:w-[90%] lg:w-[98%] xl:w-[98%] 2xl:w-[98%]">

          {/* Search and Add Button */}
          <div className="flex text-2xl md:ml-0 lg:ml-0 xl:ml-0 2xl:ml-0 ml-11 font-semibold text-center md:text-left">
            Blacklist
          </div>
          <div className="flex flex-col md:flex-row justify-between mt-5 items-center gap-4 mb-6">
            <Input type="text" value={search} onChange={handleSearch} placeholder="Search phone numbers..."
              className="w-full bg-white md:w-80 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7]
             focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white" />

            <div className="flex md:flex-row flex-col items-center gap-2">
              <div className="flex flex-row gap-3 items-center justify-between ">
                <form onSubmit={handleSubmit}>
                  <div className="flex flex-row items-center gap-2">

                    <input
                      type="file"
                      id="file-upload"
                      ref={fileInputRef} // Assign the ref to the hidden input
                      onChange={handleFileChange}
                      accept=".csv" // Accept CSV
                      required
                      // Styles to hide the default input visually but keep it functional
                      style={{
                        opacity: 0,
                        position: 'absolute',
                        zIndex: -1,
                        width: '0.1px',
                        height: '0.1px',
                        overflow: 'hidden',
                        pointerEvents: 'none',
                        whiteSpace: 'nowrap',
                      }}
                    />
                    {/* This is the visible button that will trigger the file input */}
                    <button
                      type="button" // Important: type="button" to prevent form submission
                      onClick={handleButtonClick} // Trigger the ref click
                      className="border-2 border-[#3128B7] dark:border-white hover:bg-[#251E99] text-[#3128B7] dark:text-white hover:text-white font-semibold py-1.5 px-4 
            rounded-md shadow-md transition duration-300 ease-in-out w-full md:w-auto"
                    >
                      {selectedFile ? `Selected` : <div className="flex flex-row cursor-pointer   gap-2 items-center text-sm justify-center">Bulk upload</div>}
                    </button>

                    {selectedFile && (
                      <div className="flex items-center flex-row  justify-center gap-2">
                        <Button type="submit" disabled={loading} className="bg-[#3128B7] rounded-full hover:bg-[#251E99] border-2 border-[#3128B7] text-white font-semibold py-2 px-2 
                        shadow-md transition duration-300 ease-in-out w-full md:w-auto"><CloudUpload /></Button>
                      </div>
                    )}

                  </div>

                </form>
                {selectedFile && (
                  <button onClick={() => setSelectedFile(null)}>
                    <div className=" cursor-pointer   text-red-600 group-hover:text-red-700 dark:text-red-400 dark:group-hover:text-red-300">
                      clear
                    </div>
                  </button>
                )}
                <Button className="bg-[#3128B7] hover:bg-[#251E99] cursor-pointer  border-2 border-[#3128B7] text-white font-semibold py-2 px-4 
            rounded-md shadow-md transition duration-300 ease-in-out text-sm  md:w-auto"
                  onClick={() => handleCsvDownload()}>
                    
                    Bulk template
                    </Button>

                <Button className="bg-[#3128B7] hover:bg-[#251E99] text-sm cursor-pointer  border-2 border-[#3128B7] text-white font-semibold py-2 px-4 
            rounded-md shadow-md transition duration-300 ease-in-out  md:w-auto"
                  onClick={() => handleOpenCreateBlacklist()}>
                  <div className="hidden sm:block ">
                    Add new number
                  </div>
                  <Plus className="ml-2 h-5 w-5" />
                  <Plus className="sm:visible sm:hidden"/>

                  
                </Button>
              </div>





            </div>


          </div>

          {/* Blacklist Table */}
          <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm dark:border-gray-700">
            <Table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <TableHeader className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10">
                <TableRow>
                  <TableHead className="px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider dark:text-gray-100 w-[50px]">No</TableHead>
                  <TableHead className="px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider dark:text-gray-100">
                    <button onClick={() => handleSort("phone_number")} className="cursor-pointer flex items-center gap-1">
                      Phone number
                      <ArrowUpDown className="w-3 h-3 text-black dark:text-gray-100" />
                    </button>
                  </TableHead>
                  <TableHead className="px-6 py-3 text-center text-xs font-bold text-black uppercase tracking-wider dark:text-gray-100 w-[120px]">
                    <button onClick={() => handleSort("category")} className="cursor-pointer flex items-center justify-center gap-1 w-full">
                      Category
                      <ArrowUpDown className="w-3 h-3 text-black dark:text-gray-100" />
                    </button>
                  </TableHead>
                  <TableHead className="px-6 py-3 text-center text-xs font-bold text-black uppercase tracking-wider dark:text-gray-100 w-[100px] md:w-[120px]">
                    Option
                  </TableHead>
                </TableRow></TableHeader>
              <TableBody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                {blacklistState.items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                      No blacklist entries found.
                    </TableCell>
                  </TableRow>
                ) : (
                  blacklistState.items.map((item, index) => (
                    <TableRow key={item.black_number_id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150 ease-in-out">
                      <TableCell className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">{index + 1}</TableCell>
                      <TableCell className="px-6 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{item.phone_number}</TableCell>
                      <TableCell className="px-6 py-3 whitespace-nowrap text-center">
                        <div className={`${getItemCategoryClasses(item.category)} ${baseClasses} mx-auto w-fit`}>
                          {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                          <Image
                            src={item.category.toLowerCase() === "spam" ? spam : item.category.toLowerCase() === "extortion" ? payment : fraud}
                            alt={item.category}
                            width={16}
                            height={16}
                          />
                        </div>
                      </TableCell>
                      {/* --- UPDATED TableCell for Options --- */}
                      <TableCell className="px-6 py-3 whitespace-nowrap text-center text-sm font-medium w-[100px] md:w-[120px]">
                        <div className="flex items-center justify-center gap-2"> {/* Reduced gap slightly for compactness */}
                          <button
                            onClick={() => handleItemClick(item)}
                            className="p-2 rounded-md hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors duration-150 ease-in-out group" // Added group class for hover
                            aria-label="Edit"
                          >
                            <Edit
                              className="h-4 w-4 text-indigo-600 group-hover:text-indigo-700 dark:text-indigo-400 dark:group-hover:text-indigo-300" // Color change on hover
                            />
                          </button>
                          <span className="text-gray-300 dark:text-gray-600 font-normal">|</span> {/* Font-normal for divider */}
                          <DeleteAlertDialog
                            triggerButton={
                              <button
                                className="p-2 rounded-md hover:bg-red-100 dark:hover:bg-red-900 transition-colors duration-150 ease-in-out group" // Added group class for hover
                                aria-label="Delete"
                              >
                                <Trash
                                  className="h-4 w-4 text-red-600 group-hover:text-red-700 dark:text-red-400 dark:group-hover:text-red-300" // Color change on hover
                                />
                              </button>
                            }
                            actionButtonText="Delete"
                            title={`Delete blacklist`}
                            description={`Are you sure to delete phone number:${item.phone_number} ?`}
                            onConfirm={() => deleteBlackList(item.black_number_id)}
                          />
                        </div>
                      </TableCell>
                      {/* --- END UPDATED TableCell for Options --- */}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
          {/* Pagination Controls */}
          <div className="flex flex-col md:flex-row justify-between items-center w-full mt-6 p-4 bg-gray-100 border-1 dark:bg-gray-800 rounded-lg shadow-sm">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <p className="text-sm text-gray-700 dark:text-gray-300">Entries per page:</p>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center justify-between gap-2 px-3 py-2 rounded-md border border-gray-300 bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600">
                    {pageSize !== null ? pageSize : 'Select a Number'}
                    <ChevronDown className="ml-2 h-4 w-4 text-gray-500 dark:text-gray-400" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white border border-gray-200 rounded-md shadow-lg dark:bg-gray-800 dark:border-gray-700">
                  {numberOptions.map((number) => (
                    <DropdownMenuItem key={number} onSelect={() => handleSelect(number)} className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                      {number}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="text-sm text-gray-700 dark:text-gray-300">
                {blacklistState.items.length === 0 ? 0 : (pages - 1) * pageSize + 1}-{(pages - 1) * pageSize + blacklistState.items.length} of {blacklistState.count}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePages(1)}
                  disabled={pages === 1}
                  className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                  aria-label="First page"
                >
                  <ChevronFirst className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                </button>
                <button
                  onClick={() => handlePages(pages - 1)}
                  disabled={pages === 1}
                  className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                </button>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{blacklistState.currentPage} of {blacklistState.numPages}</span>
                <button
                  onClick={() => handlePages(pages + 1)}
                  disabled={pages === blacklistState.numPages}
                  className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                  aria-label="Next page"
                >
                  <ChevronRight className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                </button>
                <button
                  onClick={() => handlePages(blacklistState.numPages)}
                  disabled={pages === blacklistState.numPages}
                  className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                  aria-label="Last page"
                >
                  <ChevronLast className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Update Blacklist Dialog */}
      {selectedItem && (
        <CustomDialog
          open={open}
          onOpenChange={handleCloseDialog}
          title="Update blacklist number"
          description={`You are updating the blacklist entry for: ${selectedItem.phone_number}`}
          footer={
            <>
              <Button variant="outline" onClick={handleCloseDialog} className="px-4 py-2 text-sm font-medium rounded-md border border-gray-300 text-gray-700 dark:text-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700">
                Cancel
              </Button>
              <Button onClick={() => updateBlackList(selectedItem.black_number_id)} variant="default" className="bg-[#3128B7] hover:bg-[#251E99] text-white font-semibold py-2 px-6 rounded-md">
                Update
              </Button>
            </>
          }
        >
          <div className="grid gap-6 p-4">
            <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_3fr] md:items-center">
              <Label htmlFor="phone_number" className="text-left md:text-right font-medium text-gray-700 dark:text-gray-300">
                Phone number
              </Label>
              <Input
                id="phone_number"
                placeholder={selectedItem.phone_number}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7] focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                value={updatePhoneNumber}
                onChange={(e) => setpUpdatePhoneNumber(e.target.value)}
              />
              {errors.phoneNumber && <span className="text-red-500 text-xs mt-1 col-span-full md:col-start-2">{errors.phoneNumber}</span>}
            </div>

            <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_3fr] md:items-center">
              <Label htmlFor="category" className="text-left md:text-right font-medium text-gray-700 dark:text-gray-300">
                Category
              </Label>
              <div className={`${getItemCategoryClasses(selectedItem.category)} ${baseClasses} justify-start w-auto`}>
                {selectedItem.category.charAt(0).toUpperCase() + selectedItem.category.slice(1)}
                <Image
                  src={selectedItem.category.toLowerCase() === "spam" ? spam : selectedItem.category.toLowerCase() === "extortion" ? payment : fraud}
                  alt={selectedItem.category}
                  width={16}
                  height={16}
                />
              </div>
            </div>
          </div>
        </CustomDialog>
      )}

      {/* Create Blacklist Dialog */}
      <CustomDialog
        open={openCreateBlacklist}
        onOpenChange={handleCloseCreateBlacklist}
        title="Add new blacklist"
        description="Fill the following to add a new blacklist number"
        footer={
          <>
            <Button variant="outline" onClick={handleCloseCreateBlacklist} className="px-4 py-2 text-sm font-medium rounded-md border border-gray-300 text-gray-700 dark:text-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700">
              Cancel
            </Button>
            <Button variant="default" className="bg-[#3128B7] hover:bg-[#251E99] text-white font-semibold py-2 px-6 rounded-md" onClick={() => createBlackList()}>
              Add
            </Button>
          </>
        }
      >
        <div className="grid gap-6 p-4">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_3fr] md:items-center">
            <Label htmlFor="phoneNumber" className="text-left md:text-right font-medium text-gray-700 dark:text-gray-300">
              Phone number
            </Label>
            <Input
              id="phoneNumber"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7] focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              value={phoneNumber}
              onChange={(e) => setpPhoneNumber(e.target.value)}
            />
            {errors.phoneNumber && <span className="text-red-500 text-xs mt-1 col-span-full md:col-start-2">{errors.phoneNumber}</span>}
          </div>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_3fr] md:items-center">
            <Label htmlFor="description" className="text-left md:text-right font-medium text-gray-700 dark:text-gray-300">
              Description
            </Label>
            <Input
              id="description"
              type="text"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7] focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_3fr] md:items-center">
            <Label htmlFor="category" className="text-left md:text-right font-medium text-gray-700 dark:text-gray-300">
              Category
            </Label>
            <Select value={selection} onValueChange={setSelection}>
              <SelectTrigger className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7] focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                <SelectValue placeholder={selection} />
              </SelectTrigger>
              <SelectContent className="bg-white border border-gray-200 rounded-md shadow-lg dark:bg-gray-800 dark:border-gray-700">
                {options.map((option) => (
                  <SelectItem key={option} value={option} className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CustomDialog>

      <CustomDialog
        open={bulkErrrOpen}
        onOpenChange={() => setBulkErrrOpen(false)}
        title="Error"
        description="error message while upload blaclist from .csv"
        footer={
          <>
            <Button variant="outline" onClick={() => setBulkErrrOpen(false)} className="px-4 py-2 text-sm font-medium rounded-md border border-gray-300 text-gray-700 dark:text-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700">
              Cancel
            </Button>

          </>
        }
      >
        <div className="grid gap-6 h-50 overflow-auto p-4">
          {error != null && error != "[]" ? <p className="text-[#dc3545] mt-2.5 bg-[#f8d7da] border-1 border-[#f5c6cb] rounded-xl p-2.5"
          >{error!.replace(/[\[\]]/g, '').split("blacklist entry already exists").join("the black number already exists")}</p>
            : <p className="text-[#dc3545] mt-2.5 bg-[#f8d7da] border-1 text-center text-2xl border-[#f5c6cb] rounded-xl p-2.5"
            >Empty .csv file</p>
          }

        </div>
      </CustomDialog>
    </div>

  );
}